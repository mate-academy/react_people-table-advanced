import { Routes, Route, Navigate } from 'react-router-dom';

import { Layout } from './components/Layout';
import { HomePage } from './components/HomePage';
import { PeoplePage } from './components/PeoplePage';
import { NotFoundPage } from './components/NotFoundPage';

import './App.scss';

export const App = () => {
  return (
    <Routes>
      <Route path="/home" element={<Navigate to={'/'} replace />}></Route>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />}></Route>
        <Route path="/people" element={<PeoplePage />}>
          <Route path=":personLink" element={<PeoplePage />}></Route>
        </Route>
        <Route path="*" element={<NotFoundPage />}></Route>
      </Route>
    </Routes>
  );
};
