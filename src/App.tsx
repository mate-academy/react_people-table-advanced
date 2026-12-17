// import { PeoplePage } from './components/PeoplePage';
import { Nav } from './components/NavBar';
import { Container } from './components/Container';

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
