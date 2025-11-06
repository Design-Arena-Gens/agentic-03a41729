import Link from 'next/link';

export default function Page() {
  return (
    <div className="space-y-10">
      <section className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight">Learn JavaScript ES6 and AngularJS</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Practical, fun lessons with live playgrounds and short quizzes. Build muscle memory, not
          just theory.
        </p>
        <div className="flex gap-3 justify-center">
          <Link href="/js" className="btn">Start with ES6</Link>
          <Link href="/angularjs" className="btn bg-gray-900 hover:bg-black">Jump into AngularJS</Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        <div className="card p-6">
          <h3 className="font-semibold mb-2">Bite-sized lessons</h3>
          <p className="text-gray-600">Short, focused lessons you can finish fast.</p>
        </div>
        <div className="card p-6">
          <h3 className="font-semibold mb-2">Live playground</h3>
          <p className="text-gray-600">Run ES6 and AngularJS code in-browser.</p>
        </div>
        <div className="card p-6">
          <h3 className="font-semibold mb-2">Quizzes</h3>
          <p className="text-gray-600">Reinforce concepts with instant feedback.</p>
        </div>
      </section>

      <section className="card p-6">
        <h2 className="text-2xl font-bold mb-4">Path</h2>
        <ol className="list-decimal ml-6 space-y-2 text-gray-700">
          <li>Master ES6 essentials: let/const, arrow functions, destructuring, modules.</li>
          <li>Understand AngularJS: modules, controllers, directives, two-way binding.</li>
          <li>Build tiny apps: a counter, todo list, and API fetcher.</li>
        </ol>
      </section>
    </div>
  );
}
