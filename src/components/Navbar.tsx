import { NavLink, useLocation, useMatch } from 'react-router-dom';
import classNames from 'classnames';

export const Navbar = () => {
  const matchHome = useMatch({ path: '/', end: true });
  const matchPeople = useMatch('/People/*');

  const { search } = useLocation();
  const isItemsPage = Boolean(useMatch('/people/*'));

  const targetPath = isItemsPage && search ? `/people${search}` : '/people';

  return (
    <nav
      data-cy="nav"
      className="navbar has-shadow "
      role="navigation"
      aria-label="main navigation"
    >
      <div className="container">
        <div className="navbar-brand">
          <NavLink
            className={classNames('navbar-item ', {
              'has-background-grey-lighter': matchHome,
            })}
            to="/"
          >
            Home
          </NavLink>

          <NavLink
            to={targetPath}
            className={classNames('navbar-item', {
              'has-background-grey-lighter': matchPeople,
            })}
          >
            People
          </NavLink>
        </div>
      </div>
    </nav>
  );
};
