import { NavLink, useLocation } from 'react-router-dom';
import cn from 'classnames';

export function Nav() {
  const { search } = useLocation();

  return (
    <nav
      data-cy="nav"
      className="navbar is-fixed-top has-shadow"
      role="navigation"
      aria-label="main navigation"
    >
      <div className="container">
        <div className="navbar-brand">
          <NavLink
            className={({ isActive }) =>
              cn('navbar-item', {
                'has-background-grey-lighter': isActive,
              })
            }
            to="/"
          >
            Home
          </NavLink>

          <NavLink
            className={({ isActive }) =>
              cn('navbar-item', {
                'has-background-grey-lighter': isActive,
              })
            }
            to={{
              pathname: '/people',
              search,
            }}
          >
            People
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
