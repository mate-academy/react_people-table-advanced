import { useSearchParams, NavLink, Link } from 'react-router-dom';
import cn from 'classnames';

export const PeopleFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const sex = searchParams.get('sex');
  const centuries = searchParams.getAll('centuries');
  const query = searchParams.get('query') ?? '';

  const centurySet = (century: string) => {
    const params = new URLSearchParams(searchParams);

    const selected = params.getAll('centuries');

    params.delete('centuries');

    const newCenturies = selected.includes(century)
      ? selected.filter(item => item !== century)
      : [...selected, century];

    newCenturies.forEach(cent => {
      params.append('centuries', cent);
    });

    setSearchParams(params);
  };

  const clearCenturies = () => {
    const params = new URLSearchParams(searchParams);

    params.delete('centuries');

    setSearchParams(params);
  };

  const genderChange = (value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value === '') {
      params.delete('sex');
    } else {
      params.set('sex', value);
    }

    setSearchParams(params);
  };

  const resetHandler = () => {
    setSearchParams('');
  };

  /// reseting funtion

  return (
    <nav className="panel">
      <p className="panel-heading">Filters</p>

      <p className="panel-tabs" data-cy="SexFilter">
        <NavLink
          onClick={e => {
            e.preventDefault();
            genderChange('');
          }}
          className={cn('', {
            'is-active': sex === null,
          })}
          to="/people"
        >
          All
        </NavLink>
        <NavLink
          onClick={e => {
            e.preventDefault();
            genderChange('m');
          }}
          className={cn('', {
            'is-active': sex === 'm',
          })}
          to={`/people?sex=m`}
        >
          Male
        </NavLink>
        <NavLink
          onClick={e => {
            e.preventDefault();
            genderChange('f');
          }}
          className={cn('', {
            'is-active': sex === 'f',
          })}
          to={`/people?sex=f`}
        >
          Female
        </NavLink>
      </p>

      <div className="panel-block">
        <p className="control has-icons-left">
          <input
            data-cy="NameFilter"
            type="search"
            className="input"
            placeholder="Search"
            value={query}
            onChange={e => {
              const value = e.currentTarget.value;

              setSearchParams(prev => {
                const params = new URLSearchParams(prev);

                if (value === '') {
                  params.delete('query');
                } else {
                  params.set('query', value);
                }

                return params;
              });
            }}
          />

          <span className="icon is-left">
            <i className="fas fa-search" aria-hidden="true" />
          </span>
        </p>
      </div>

      <div className="panel-block">
        <div className="level is-flex-grow-1 is-mobile" data-cy="CenturyFilter">
          <div className="level-left">
            <button
              type="button"
              data-cy="century"
              className={cn('button mr-1', {
                'is-info': centuries.includes('16'),
              })}
              onClick={() => centurySet('16')}
            >
              16
            </button>

            <button
              type="button"
              data-cy="century"
              className={cn('button mr-1', {
                'is-info': centuries.includes('17'),
              })}
              onClick={() => centurySet('17')}
            >
              17
            </button>

            <button
              type="button"
              data-cy="century"
              className={cn('button mr-1', {
                'is-info': centuries.includes('18'),
              })}
              onClick={() => centurySet('18')}
            >
              18
            </button>

            <button
              type="button"
              data-cy="century"
              className={cn('button mr-1', {
                'is-info': centuries.includes('19'),
              })}
              onClick={() => centurySet('19')}
            >
              19
            </button>

            <button
              type="button"
              data-cy="century"
              className={cn('button mr-1', {
                'is-info': centuries.includes('20'),
              })}
              onClick={() => centurySet('20')}
            >
              20
            </button>
          </div>

          <div className="level-right ml-4">
            <button
              type="button"
              data-cy="centuryALL"
              className="button is-success is-outlined"
              onClick={clearCenturies}
            >
              All
            </button>
          </div>
        </div>
      </div>

      <div className="panel-block">
        <Link
          className="button is-link is-outlined is-fullwidth"
          to="/people"
          onClick={resetHandler}
        >
          Reset all filters
        </Link>
      </div>
    </nav>
  );
};
