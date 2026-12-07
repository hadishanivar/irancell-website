import React, { Suspense, lazy } from 'react';
import SliderPage from './slider page/SliderPage';
import IrancellNews from './news page/IrancellNews';

const ApplicatinonTabs = lazy(() => import('./application tabs/ApplicatinonTabs'));
const Shopping = lazy(() => import('./shopping page/Shopping'));
const SocialMedia = lazy(() => import('./social media/SocialMedia'));

function SectionSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-pulse">
      <div className="h-8 w-48 bg-zinc-200 rounded-xl mb-6 ms-auto" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="h-56 bg-zinc-100 rounded-3xl" />
        <div className="h-56 bg-zinc-100 rounded-3xl" />
        <div className="h-56 bg-zinc-100 rounded-3xl" />
      </div>
    </div>
  );
}

function Main() {
  return (
    <main className="overflow-x-hidden">
      <SliderPage />
      <IrancellNews />
      <Suspense fallback={<SectionSkeleton />}>
        <ApplicatinonTabs />
        <Shopping />
        <SocialMedia />
      </Suspense>
    </main>
  );
}

export default Main;
