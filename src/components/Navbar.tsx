import classNames from 'classnames';
import React from 'react';
import { Link } from 'react-router-dom';

type Props = {
  isHome: boolean;
  isPeoplePage: boolean;
};

export const Navbar: React.FC<Props> = ({ isHome, isPeoplePage }) => {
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

          <Link
            aria-current="page"
            className={classNames('navbar-item', {
              'has-background-grey-lighter': isPeoplePage,
            })}
            to="/people"
          >
            People
          </Link>
        </div>
      </div>
    </nav>
  );
};
