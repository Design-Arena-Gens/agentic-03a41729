import Link from 'next/link';

export function Nav() {
  return (
    <header className="border-b bg-white">
      <div className="container flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-bold text-brand-700">AngularJS Fun Academy</Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link className="hover:text-brand-700" href="/js">ES6 Basics</Link>
          <Link className="hover:text-brand-700" href="/angularjs">AngularJS Basics</Link>
          <Link className="hover:text-brand-700" href="/playground">Playground</Link>
          <Link className="hover:text-brand-700" href="/quiz">Quizzes</Link>
        </nav>
      </div>
    </header>
  );
}
