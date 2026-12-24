import React from 'react';
import cn from 'classnames';
import { Link, useSearchParams } from 'react-router-dom';
import { getSearchWith } from '../utils/searchHelper';

const sexFilters = ['All', 'Male', 'Female'];

export const PeopleFilters: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const centuries = [16, 17, 18, 19, 20];
  const centuriesParams = searchParams.getAll('centuries');

  const queryLine = searchParams.get('query') || '';

  const handleSexFilterLink = (sexFilter: string) => {
    switch (sexFilter) {
      case 'All':
        return getSearchWith(searchParams, {
          sex: null,
        });
      default:
        return getSearchWith(searchParams, {
          sex: sexFilter.charAt(0).toLowerCase(),
        });
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.trim() === '') {
      const newSort = getSearchWith(searchParams, {
        query: null,
      });

      setSearchParams(newSort);
    } else {
      const newSort = getSearchWith(searchParams, {
        query: e.target.value,
      });

      setSearchParams(newSort);
    }
  };

  const handleCenturies = (century: number) => {
    if (centuriesParams.includes(century.toString())) {
      return getSearchWith(searchParams, {
        centuries: [...centuriesParams.filter(param => +param !== century)],
      });
    } else {
      return getSearchWith(searchParams, {
        centuries: [...centuriesParams, century.toString()],
      });
    }
  };

  return (
    <nav className="panel">
      <p className="panel-heading">Filters</p>

      <p className="panel-tabs" data-cy="SexFilter">
        {sexFilters.map((sexFilter, index) => {
          const filtered =
            searchParams.get('sex') === sexFilter[0].toLowerCase();
          const defaultAll =
            searchParams.get('sex') === null && sexFilter === 'All';

          return (
            <Link
              key={index}
              to={{ search: `${handleSexFilterLink(sexFilter)}` }}
              className={cn({
                'is-active': filtered || defaultAll,
              })}
            >
              {sexFilter}
            </Link>
          );
        })}
      </p>

      <div className="panel-block">
        <p className="control has-icons-left">
          <input
            data-cy="NameFilter"
            type="search"
            className="input"
            placeholder="Search"
            value={queryLine}
            onChange={handleSearch}
          />

          <span className="icon is-left">
            <i className="fas fa-search" aria-hidden="true" />
          </span>
        </p>
      </div>

      <div className="panel-block">
        <div className="level is-flex-grow-1 is-mobile" data-cy="CenturyFilter">
          <div className="level-left">
            {centuries.map((century, index) => {
              return (
                <Link
                  key={index}
                  data-cy="century"
                  className={cn(`button mr-1`, {
                    'is-info': centuriesParams.find(
                      param => +param === century,
                    ),
                    //centuriesParams === century
                    //centuriesParams.include(century)
                  })}
                  // handle function params and etc
                  to={`/people?${handleCenturies(century)}`}
                >
                  {century}
                </Link>
              );
            })}
          </div>

          <div className="level-right ml-4">
            <Link
              data-cy="centuryALL"
              className={cn('button is-success', {
                'is-outlined': centuriesParams.length > 0,
              })}
              to={{
                pathname: '/people',
                search: getSearchWith(searchParams, {
                  centuries: null,
                }),
              }}
            >
              All
            </Link>
          </div>
        </div>
      </div>

      {/* reset works on table sort by arrows too but dont have to */}
      <div className="panel-block">
        <Link
          className="button is-link is-outlined is-fullwidth"
          to={{
            pathname: '/people',
            search: getSearchWith(searchParams, {
              centuries: null,
              sex: null,
              query: null,
            }),
          }}
        >
          Reset all filters
        </Link>
      </div>
    </nav>
  );
};
