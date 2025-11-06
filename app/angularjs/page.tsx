import Link from 'next/link';

const Code = ({ children }: { children: React.ReactNode }) => (
  <pre className="code">
    <code>{children}</code>
  </pre>
);

export default function AngularJSPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">AngularJS Basics</h1>
      <p className="text-gray-700">AngularJS (1.x) uses templates with directives and a scoped controller.</p>

      <section className="card p-6 space-y-4">
        <h2 className="text-xl font-semibold">Hello, AngularJS</h2>
        <Code>{`<div ng-app>
  <p>Hello {{'AngularJS'.toUpperCase()}}!</p>
</div>`}</Code>
        <p>
          In AngularJS, expressions inside <code className="font-mono bg-gray-100 px-1">{{ }}</code> are evaluated in the scope.
        </p>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-xl font-semibold">Controller & Two-way Binding</h2>
        <Code>{`<div ng-app="app" ng-controller="MainCtrl as vm">
  <input ng-model="vm.name" placeholder="Your name" />
  <p>Hi {{vm.name || 'friend'}}!</p>
</div>

<script>
  angular.module('app', [])
    .controller('MainCtrl', function() {
      this.name = 'Ada';
    });
</script>`}</Code>
      </section>

      <section className="card p-6 space-y-4">
        <h2 className="text-xl font-semibold">Directives (ng-repeat)</h2>
        <Code>{`<ul>
  <li ng-repeat="todo in vm.todos">{{todo}}</li>
</ul>`}</Code>
      </section>

      <div className="flex gap-3">
        <Link className="btn" href="/playground?mode=angular&snippet=hello">Run in Playground</Link>
        <Link className="btn bg-gray-900 hover:bg-black" href="/playground?mode=angular&snippet=todo">Try Todo List</Link>
      </div>
    </div>
  );
}
