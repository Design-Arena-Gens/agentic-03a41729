"use client";

import { useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'classnames';

export type PlaygroundMode = 'es6' | 'angular';

type Props = {
  initialMode?: PlaygroundMode;
  initialSnippet?: string;
};

const presetSnippets: Record<string, { mode: PlaygroundMode; html?: string; js?: string; title: string }> = {
  double: {
    mode: 'es6',
    title: 'ES6: double() map()',
    js: `const double = (n) => n * 2;\nconst nums = [1,2,3].map(double);\nconsole.log('nums:', nums);`,
  },
  hello: {
    mode: 'angular',
    title: 'AngularJS: Hello',
    html: `<div ng-app>\n  <p>Hello {{'AngularJS'.toUpperCase()}}! ??</p>\n</div>`
  },
  todo: {
    mode: 'angular',
    title: 'AngularJS: Todo List',
    html: `<div ng-app="app" ng-controller="MainCtrl as vm" class="p-4">\n  <h3>Todo ??</h3>\n  <form ng-submit="vm.add()" class="mb-2">\n    <input ng-model="vm.text" placeholder="What to do?" />\n    <button>Add</button>\n  </form>\n  <ul>\n    <li ng-repeat="t in vm.todos track by $index">\n      <label><input type="checkbox" ng-model="t.done"/> {{t.text}}</label>\n    </li>\n  </ul>\n</div>\n<script>\nangular.module('app', [])\n.controller('MainCtrl', function() {\n  this.todos = [{ text: 'Learn ES6' }, { text: 'Try AngularJS' }];\n  this.add = () => {\n    if (!this.text) return;\n    this.todos.push({ text: this.text });\n    this.text = '';\n  };\n});\n</script>`
  }
};

export function Playground({ initialMode = 'es6', initialSnippet }: Props) {
  const [mode, setMode] = useState<PlaygroundMode>(initialMode);
  const [html, setHtml] = useState<string>(presetSnippets[initialSnippet ?? 'hello']?.html ?? '<div></div>');
  const [js, setJs] = useState<string>(presetSnippets[initialSnippet ?? 'double']?.js ?? 'console.log("hi")');
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (initialSnippet && presetSnippets[initialSnippet]) {
      const preset = presetSnippets[initialSnippet];
      setMode(preset.mode);
      if (preset.html) setHtml(preset.html);
      if (preset.js) setJs(preset.js);
    }
  }, [initialSnippet]);

  const doc = useMemo(() => {
    if (mode === 'es6') {
      return `<!doctype html>\n<html><head><meta charset=\"utf-8\"/>\n<style>body{font:14px system-ui;padding:12px}</style>\n</head><body>\n<script>\n(()=>{\n  const _logs=[];\n  const origLog = console.log;\n  console.log = (...args)=>{ _logs.push(args.map(a=>typeof a==='object'?JSON.stringify(a):String(a)).join(' ')); origLog(...args)};\n  try{\n    ${js}\n  }catch(e){console.log('Error:', e.message)}\n  parent.postMessage({ type:'logs', logs:_logs }, '*');\n})();\n</script>\n</body></html>`;
    }

    // AngularJS mode
    return `<!doctype html>\n<html>\n<head>\n  <meta charset=\"utf-8\"/>\n  <script src=\"https://cdn.jsdelivr.net/npm/angular@1.8.3/angular.min.js\"></script>\n  <style>body{font:14px system-ui;padding:12px}</style>\n</head>\n<body>\n${html}\n</body></html>`;
  }, [mode, html, js]);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.data?.type === 'logs') setLogs(e.data.logs ?? []);
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const run = () => {
    setLogs([]);
    const iframe = iframeRef.current;
    if (!iframe) return;
    iframe.srcdoc = doc;
  };

  useEffect(() => {
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc]);

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="card p-4 space-y-3">
        <div className="flex items-center gap-2">
          <label className="text-sm">Mode:</label>
          <select
            value={mode}
            onChange={(e) => setMode(e.target.value as PlaygroundMode)}
            className="border rounded px-2 py-1"
          >
            <option value="es6">ES6</option>
            <option value="angular">AngularJS</option>
          </select>
          <button className="btn ml-auto" onClick={run}>Run ?</button>
        </div>

        {mode === 'angular' ? (
          <div className="space-y-2">
            <label className="text-sm font-medium">HTML + Script</label>
            <textarea
              className="w-full h-72 border rounded p-2 font-mono text-sm"
              value={html}
              onChange={(e) => setHtml(e.target.value)}
            />
          </div>
        ) : (
          <div className="space-y-2">
            <label className="text-sm font-medium">ES6 Script</label>
            <textarea
              className="w-full h-72 border rounded p-2 font-mono text-sm"
              value={js}
              onChange={(e) => setJs(e.target.value)}
            />
          </div>
        )}

        {mode === 'es6' && (
          <div>
            <h3 className="text-sm font-medium mb-1">Console</h3>
            <div className="code h-32 overflow-auto">{logs.map((l, i) => (
              <div key={i}>{l}</div>
            ))}</div>
          </div>
        )}
      </div>

      <div className="card">
        <iframe ref={iframeRef} className="w-full h-[560px] rounded-xl" sandbox="allow-scripts" title="preview" />
      </div>
    </div>
  );
}
