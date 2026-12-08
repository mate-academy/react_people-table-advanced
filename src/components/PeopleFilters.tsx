import { useSearchParams } from 'react-router-dom';
import cn from 'classnames';

export const PeopleFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const centuryButtons = ['16', '17', '18', '19', '20'];
  const sexButtons = [
    { value: 'all', label: 'All' },
    { value: 'm', label: 'Male' },
    { value: 'f', label: 'Female' },
  ];
  const centuries = searchParams.getAll('centuries') || [];
  const query = searchParams.get('query') || '';
  const sex = searchParams.get('sex') || 'all';

  const toggleCentury = (century: string) => {
    const urlParams = searchParams;
    const newCenturies = centuries.includes(century)
      ? centuries.filter(c => c !== century)
      : [...centuries, century];

    urlParams.delete('centuries');
    newCenturies.forEach(c => urlParams.append('centuries', c));
    setSearchParams(urlParams);
  };

  const onToggleAllCenturies = () => {
    const urlParams = searchParams;

    urlParams.delete('centuries');
    setSearchParams(urlParams);
  };

  const onSexChange = (selectedSex: string) => {
    const urlParams = searchParams;

    if (selectedSex === 'all') {
      urlParams.delete('sex');
    } else {
      urlParams.set('sex', selectedSex);
    }

    setSearchParams(urlParams);
  };

  const onSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const urlParams = searchParams;
    const value = event.target.value;

    if (value) {
      urlParams.set('query', value);
    } else {
      urlParams.delete('query');
    }

    setSearchParams(urlParams);
  };

  const onResetFilters = () => {
    setSearchParams({});
  };

  return (
    <nav className="panel">
      <p className="panel-heading">Filters</p>

      <p className="panel-tabs" data-cy="SexFilter">
        {sexButtons.map(sexOption => (
          <a
            key={sexOption.value}
            className={cn({ 'is-active': sex === sexOption.value })}
            onClick={() => onSexChange(sexOption.value)}
          >
            {sexOption.label}
          </a>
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
            onChange={onSearchChange}
          />

          <span className="icon is-left">
            <i className="fas fa-search" aria-hidden="true" />
          </span>
        </p>
      </div>

      <div className="panel-block">
        <div className="level is-flex-grow-1 is-mobile" data-cy="CenturyFilter">
          <div className="level-left">
            {centuryButtons.map(century => (
              <button
                key={century}
                data-cy="century"
                className={cn('button mr-1', {
                  'is-info': centuries.includes(century),
                })}
                onClick={() => toggleCentury(century)}
              >
                {century}
              </button>
            ))}
          </div>

          <div className="level-right ml-4">
            <button
              data-cy="centuryALL"
              className={cn('button is-success', {
                'is-outlined': searchParams.getAll('centuries').length > 0,
              })}
              onClick={onToggleAllCenturies}
            >
              All
            </button>
          </div>
        </div>
      </div>

      <div className="panel-block">
        <button
          className="button is-link is-outlined is-fullwidth"
          onClick={onResetFilters}
        >
          Reset all filters
        </button>
      </div>
    </nav>
  );
};
