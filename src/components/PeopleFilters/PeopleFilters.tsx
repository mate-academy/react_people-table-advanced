import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getSearchWith } from '../../utils/searchHelper';

const CENTURIES_FILTER = ['16', '17', '18', '19', '20'] as const;
const SEX_FILTER = ['All', 'Male', 'Female'] as const;

export const PeopleFilters = () => {
  const [searchParams] = useSearchParams();
  const sex: string = searchParams.get('sex') || '';
  const urlQuery: string = searchParams.get('query') || '';
  const [query, setQuery] = useState(urlQuery);
  const centuries: string[] = searchParams.getAll('centuries') || [];
  const navigate = useNavigate();

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    if (query === urlQuery) {
      return;
    }

    const timeout = window.setTimeout(() => {
      navigate({
        pathname: '/people',
        search: getSearchWith(searchParams, {
          ...Object.fromEntries(searchParams.entries()),
          query: query.trim() || null,
        }),
      });
    }, 300);

    return () => window.clearTimeout(timeout);
  }, [query, urlQuery, searchParams, navigate]);

  const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  };

  return (
    <nav className="panel">
      <p className="panel-heading">Filters</p>

      <p className="panel-tabs" data-cy="SexFilter">
        {SEX_FILTER.map(item => (
          <Link
            key={item}
            className={`${
              item === 'All'
                ? sex
                  ? ''
                  : 'is-active'
                : sex === item[0].toLocaleLowerCase()
                  ? 'is-active'
                  : ''
            }`}
            to={{
              pathname: '/people',
              search: getSearchWith(searchParams, {
                sex: item !== 'All' ? item[0].toLocaleLowerCase() : null,
              }),
            }}
          >
            {item}
          </Link>
        ))}
      </p>

      <div className="panel-block">
        <p className="control has-icons-left">
          <input
            data-cy="NameFilter"
            type="search"
            className="input"
            placeholder="Search"
            value={query}
            onChange={handleQueryChange}
          />

          <span className="icon is-left">
            <i className="fas fa-search" aria-hidden="true" />
          </span>
        </p>
      </div>

      <div className="panel-block">
        <div className="level is-flex-grow-1 is-mobile" data-cy="CenturyFilter">
          <div className="level-left">
            {CENTURIES_FILTER.map(century => (
              <Link
                key={century}
                data-cy="century"
                className={`button mr-1 ${centuries.includes(century) ? 'is-info' : ''}`}
                to={{
                  pathname: '/people',
                  search: getSearchWith(searchParams, {
                    centuries: centuries.includes(century)
                      ? centuries.filter(c => c !== century)
                      : [...centuries, century],
                  }),
                }}
              >
                {century}
              </Link>
            ))}
          </div>

          <div className="level-right ml-4">
            <Link
              data-cy="centuryALL"
              className="button is-success is-outlined"
              to={{
                pathname: '/people',
                search: getSearchWith(searchParams, { centuries: [] }),
              }}
            >
              All
            </Link>
          </div>
        </div>
      </div>

      <div className="panel-block">
        <Link
          className="button is-link is-outlined is-fullwidth"
          to={{
            pathname: '/people',
            search: '',
          }}
        >
          Reset all filters
        </Link>
      </div>
    </nav>
  );
};
