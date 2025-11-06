import { Playground } from '@/components/Playground';
import { Suspense } from 'react';

function ReadSearchParams() {
  const searchParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const mode = (searchParams?.get('mode') as 'es6' | 'angular') || 'es6';
  const snippet = searchParams?.get('snippet') || undefined;
  return <Playground initialMode={mode} initialSnippet={snippet} />;
}

export default function PlaygroundPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Playground</h1>
      <p className="text-gray-700">Tweak the code and hit Run. Learn by doing!</p>
      <Suspense fallback={<div>Loading?</div>}>
        <ReadSearchParams />
      </Suspense>
    </div>
  );
}
