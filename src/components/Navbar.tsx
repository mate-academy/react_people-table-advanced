import React from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import cn from 'classnames';

export const Navbar: React.FC = () => {
  const links = ['Home', 'People'];

  const { pathname } = useLocation();

  const [searchParams] = useSearchParams();

  return (
    <nav
      data-cy="nav"
      className="navbar is-fixed-top has-shadow"
      role="navigation"
      aria-label="main navigation"
    >
      <div className="container">
        <div className="navbar-brand">
          {links.map((link, index) => {
            const isExactRoute = pathname === `/${link.toLowerCase()}`;
            const isNestedRoute = pathname.startsWith(
              `/${link.toLowerCase()}/`,
            );
            const isHome = pathname === '/' && link === 'Home';

            return (
              <Link
                key={index}
                to={{
                  pathname: link === 'Home' ? '/' : `/${link.toLowerCase()}`,
                  search: searchParams.toString(),
                }}
                className={cn('navbar-item', {
                  'has-background-grey-lighter':
                    isExactRoute || isNestedRoute || isHome,
                })}
              >
                {link}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
