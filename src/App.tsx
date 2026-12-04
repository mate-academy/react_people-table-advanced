import { PeoplePage } from './components/PeoplePage';
import { Navbar } from './components/Navbar';

import './App.scss';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';

const HomePage = () => {
  return <h1 className="title">Home Page</h1>;
};

const NotFoundPage = () => {
  return <h1 className="title">Page not found</h1>;
};

export const App = () => {
  const location = useLocation();

  const isHome = location.pathname === '/';
  const isPeoplePage =
    location.pathname.startsWith('/people/') || location.pathname === '/people';

  return (
    <div data-cy="app">
      <Navbar isHome={isHome} isPeoplePage={isPeoplePage} />

      <main className="section">
        <div className="container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/people" element={<PeoplePage />} />
            <Route path="/people/:slug" element={<PeoplePage />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};
