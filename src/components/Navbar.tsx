import classNames from 'classnames';
import { Link, useLocation } from 'react-router-dom';
import { SearchLink } from './SearchLink';

export const Navbar = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const isPeople = pathname === '/people' || pathname.startsWith('/people/');

  return (
    <nav
      data-cy="nav"
      className="navbar is-fixed-top has-shadow"
      role="navigation"
      aria-label="main navigation"
    >
      <div className="container">
        <div className="navbar-brand">
          <Link
            className={classNames('navbar-item', {
              'has-background-grey-lighter': isHome,
            })}
            to="/"
          >
            Home
          </Link>

          <SearchLink
            aria-current="page"
            className={classNames('navbar-item', {
              'has-background-grey-lighter': isPeople,
            })}
            params={{}}
            to="/people"
          >
            People
          </SearchLink>
        </div>
      </div>
    </nav>
  );
};
