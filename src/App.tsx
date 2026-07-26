import { useCallback, useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/components/Home';
import TestsPage from '@/components/TestsPage';
import BookingPage from '@/components/BookingPage';
import ReportsPage from '@/components/ReportsPage';
import { supabase, type Test, type Package } from '@/lib/supabase';

type Page = 'home' | 'book' | 'reports' | 'tests';

export default function App() {

  const [page, setPage] = useState<Page>('home');
  const [tests, setTests] = useState<Test[]>([]);
  const [packages, setPackages] = useState<Package[]>([]);
  const [testsLoading, setTestsLoading] = useState(true);
  const [testsError, setTestsError] = useState<string | null>(null);
  const [initialTestId, setInitialTestId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setTestsLoading(true);
      const [testsRes, packagesRes] = await Promise.all([
        supabase.from('tests').select('*').order('popular', { ascending: false }).order('name', { ascending: true }),
        supabase.from('packages').select('*').order('popular', { ascending: false }).order('price', { ascending: true }),
      ]);
      if (cancelled) return;
      if (testsRes.error) {
        setTestsError(testsRes.error.message);
      } else {
        setTests((testsRes.data as Test[]) ?? []);
        setPackages((packagesRes.data as Package[]) ?? []);
      }
      setTestsLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const navigate = useCallback((p: Page) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const bookTest = useCallback(
    (test?: Test) => {
      if (test) setInitialTestId(test.id);
      navigate('book');
    },
    [navigate]
  );

  const bookPackage = useCallback(
    (_pkg: Package) => {
      navigate('book');
    },
    [navigate]
  );

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar active={page} onNavigate={navigate} />

      <main className="flex-1">
        {testsLoading ? (
          <LoadingState />
        ) : testsError ? (
          <ErrorState message={testsError} />
        ) : page === 'home' ? (
          <Home tests={tests} packages={packages} onBook={bookTest} onBookPackage={bookPackage} onNavigate={navigate} />
        ) : page === 'tests' ? (
          <TestsPage tests={tests} onBook={bookTest} />
        ) : page === 'book' ? (
          <BookingPage
            tests={tests}
            initialTestId={initialTestId}
            onClearInitial={() => setInitialTestId(null)}
          />
        ) : page === 'reports' ? (
          <ReportsPage />
        ) : null}
      </main>

      <Footer />
    </div>
  );
}

function LoadingState() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-32 text-center">
      <div className="inline-block w-8 h-8 border-3 border-fuchsia-200 border-t-fuchsia-600 rounded-full animate-spin" />
      <p className="mt-4 text-sm text-slate-500">Loading tests...</p>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-32 text-center">
      <p className="text-lg font-semibold text-slate-900">Couldn't load the test catalog</p>
      <p className="mt-2 text-sm text-slate-500">{message}</p>
    </div>
  );
}
