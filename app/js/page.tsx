import Link from 'next/link';

const Code = ({ children }: { children: React.ReactNode }) => (
  <pre className="code">
    <code>{children}</code>
  </pre>
);

export default function ES6Page() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">JavaScript ES6 Basics</h1>
      <p className="text-gray-700">Core modern JS features you will use in Angular, React, and everywhere.</p>

      <section className="card p-6 space-y-4">
        <h2 className="text-xl font-semibold">Variables: let vs const</h2>
        <p>Use <code className="font-mono bg-gray-100 px-1">const</code> by default; fall back to <code className="font-mono bg-gray-100 px-1">let</code> when you need reassignment.</p>
        <Code>{`const name = 'Ada';
let count = 0;
count += 1;`}</Code>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-xl font-semibold">Arrow functions</h2>
        <Code>{`const double = (n) => n * 2;
const nums = [1,2,3].map(double); // [2,4,6]`}</Code>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-xl font-semibold">Destructuring</h2>
        <Code>{`const user = { id: 42, name: 'Ada', city: 'London' };
const { id, name } = user;
const [first, ...rest] = [10, 20, 30];`}</Code>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-xl font-semibold">Modules</h2>
        <Code>{`// math.js
export const add = (a, b) => a + b;
// app.js
import { add } from './math.js';
console.log(add(2,3));`}</Code>
      </section>

      <div className="flex gap-3">
        <Link className="btn" href="/playground?mode=es6&snippet=double">Try in Playground</Link>
        <Link className="btn bg-gray-900 hover:bg-black" href="/angularjs">Next: AngularJS Basics</Link>
      </div>
    </div>
  );
}
