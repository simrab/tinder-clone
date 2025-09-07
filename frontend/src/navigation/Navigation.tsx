import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';

const HomeLazy = lazy(() => import('@/pages/Home'));
const MatchesLazy = lazy(() => import('@/pages/Matches'));

export function LoggedInRouter() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomeLazy />} />
        <Route path="/matches" element={<MatchesLazy />} />
      </Routes>
    </>
  );
}
