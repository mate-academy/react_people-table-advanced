import classNames from 'classnames';
import { useSearchParams } from 'react-router-dom';

export const PeopleFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('query');
  const centuries = searchParams.getAll('centuries');
  const sex = searchParams.get('sex');

  return (
    <nav className="panel">
      <p className="panel-heading">Filters</p>

      <p className="panel-tabs" data-cy="SexFilter">
        {['All', 'Male', 'Female'].map(sexFilter => {
          const isActive =
            (sexFilter === 'All' && !sex) ||
            (sexFilter === 'Male' && sex === 'm') ||
            (sexFilter === 'Female' && sex === 'f');

          return (
            <a
              key={sexFilter}
              className={classNames({ 'is-active': isActive })}
              onClick={() => {
                setSearchParams(currentParams => {
                  if (sexFilter === 'All') {
                    currentParams.delete('sex');

                    return currentParams;
                  }

                  if (sexFilter === 'Male') {
                    currentParams.set('sex', 'm');

                    return currentParams;
                  }

                  if (sexFilter === 'Female') {
                    currentParams.set('sex', 'f');

                    return currentParams;
                  }

                  return currentParams;
                });
              }}
            >
              {sexFilter}
            </a>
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
            value={query || ''}
            onChange={event => {
              setSearchParams(currentParams => {
                if (event.target.value) {
                  currentParams.set('query', event.target.value);
                } else {
                  currentParams.delete('query');
                }

                return currentParams;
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
            {[16, 17, 18, 19, 20].map(value => (
              <a
                key={value}
                data-cy="century"
                className={classNames('button mr-1', {
                  'is-info': centuries.includes(`${value}`),
                })}
                onClick={() => {
                  setSearchParams(currentParams => {
                    if (
                      !currentParams.getAll('centuries').includes(`${value}`)
                    ) {
                      currentParams.append('centuries', `${value}`);
                    } else {
                      const newParams = currentParams
                        .getAll('centuries')
                        .filter(currentValue => currentValue !== `${value}`);

                      currentParams.delete('centuries');

                      newParams.forEach(currentValue =>
                        currentParams.append('centuries', currentValue),
                      );
                    }

                    return currentParams;
                  });
                }}
              >
                {value}
              </a>
            ))}
          </div>

          <div className="level-right ml-4">
            <a
              data-cy="centuryALL"
              className="button is-success is-outlined"
              onClick={() => {
                setSearchParams(currentParams => {
                  currentParams.delete('centuries');

                  return currentParams;
                });
              }}
            >
              All
            </a>
          </div>
        </div>
      </div>

      <div className="panel-block">
        <a className="button is-link is-outlined is-fullwidth" href="#/people">
          Reset all filters
        </a>
      </div>
    </nav>
  );
};
