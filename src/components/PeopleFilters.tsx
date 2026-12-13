import { useSearchParams } from 'react-router-dom';
import { SearchLink } from './SearchLink';
import clsx from 'clsx';
import { getSearchWith } from '../utils/searchHelper';

export const PeopleFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const sexType = searchParams.get('sex');
  const getCenturies = searchParams.getAll('centuries');

  return (
    <nav className="panel">
      <p className="panel-heading">Filters</p>

      <p className="panel-tabs" data-cy="SexFilter">
        <SearchLink
          className={clsx(!sexType && 'is-active')}
          params={{ sex: null }}
        >
          All
        </SearchLink>

        <SearchLink
          className={clsx(sexType === 'm' && 'is-active')}
          params={{ sex: 'm' }}
        >
          Male
        </SearchLink>
        <SearchLink
          className={clsx(sexType === 'f' && 'is-active')}
          params={{ sex: 'f' }}
        >
          Female
        </SearchLink>
      </p>

      <div className="panel-block">
        <p className="control has-icons-left">
          <input
            data-cy="NameFilter"
            type="search"
            className="input"
            placeholder="Search"
            onChange={e => {
              setSearchParams(
                getSearchWith(searchParams, { query: e.target.value }),
              );

              if (e.target.value === '') {
                setSearchParams(getSearchWith(searchParams, { query: null }));
              }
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
            <SearchLink
              data-cy="century"
              className={clsx(
                'button',
                'mr-1',
                getCenturies?.includes('16') && 'is-info',
              )}
              params={
                getCenturies.includes('16')
                  ? { centuries: getCenturies.filter(item => item !== '16') }
                  : { centuries: [...getCenturies, '16'] }
              }
            >
              16
            </SearchLink>

            <SearchLink
              data-cy="century"
              className={clsx(
                'button',
                'mr-1',
                getCenturies?.includes('17') && 'is-info',
              )}
              params={
                getCenturies.includes('17')
                  ? { centuries: getCenturies.filter(item => item !== '17') }
                  : { centuries: [...getCenturies, '17'] }
              }
            >
              17
            </SearchLink>

            <SearchLink
              data-cy="century"
              className={clsx(
                'button',
                'mr-1',
                getCenturies?.includes('18') && 'is-info',
              )}
              params={
                getCenturies.includes('18')
                  ? { centuries: getCenturies.filter(item => item !== '18') }
                  : { centuries: [...getCenturies, '18'] }
              }
            >
              18
            </SearchLink>

            <SearchLink
              data-cy="century"
              className={clsx(
                'button',
                'mr-1',
                getCenturies?.includes('19') && 'is-info',
              )}
              params={
                getCenturies.includes('19')
                  ? { centuries: getCenturies.filter(item => item !== '19') }
                  : { centuries: [...getCenturies, '19'] }
              }
            >
              19
            </SearchLink>

            <SearchLink
              data-cy="century"
              className={clsx(
                'button',
                'mr-1',
                getCenturies?.includes('20') && 'is-info',
              )}
              params={
                getCenturies.includes('20')
                  ? { centuries: getCenturies.filter(item => item !== '20') }
                  : { centuries: [...getCenturies, '20'] }
              }
            >
              20
            </SearchLink>
          </div>

          <div className="level-right ml-4">
            <a
              data-cy="centuryALL"
              className="button is-success is-outlined"
              href="#/people"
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
