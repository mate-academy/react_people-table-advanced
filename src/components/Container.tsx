import { Routes, Route, Navigate } from 'react-router-dom';

import { PeoplePage } from './PeoplePage';
import { NotFoundPage } from './NotFoundPage';

export function Container() {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<h1 className="title">Home Page</h1>} />

        <Route
          path="/people"
          element={
            <>
              <PeoplePage />
            </>
          }
        />
        <Route path="/people/:slug" element={<PeoplePage />} />

        <Route path="*" element={<NotFoundPage />} />

        <Route path="/home" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
