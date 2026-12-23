// import { PeoplePage } from './components/PeoplePage';
import { Nav } from './components/Navbar';
import { Container } from './components/Container';
import '@fortawesome/fontawesome-free/css/all.css';

import './App.scss';

export const App = () => {
  return (
    <div data-cy="app">
      <Nav />

      <div className="section">
        <Container />
      </div>
    </div>
  );
};
