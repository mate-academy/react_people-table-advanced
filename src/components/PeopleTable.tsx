import { Person } from '../types';
import { PersonLink } from './PersonLink';
import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Sort } from '../types/sort';
import clsx from 'clsx';

/* eslint-disable jsx-a11y/control-has-associated-label */
type Props = {
  people: Person[];
};

export const PeopleTable: React.FC<Props> = ({ people }) => {
  const [searchParams] = useSearchParams();

  const sort = searchParams.get('sort');
  const order = searchParams.get('order');

  const handleClick = (sortType: Sort) => {
    const newParams = new URLSearchParams(searchParams.toString());

    if (sort === sortType) {
      if (order !== null) {
        newParams.delete('order');
        newParams.delete('sort');
      } else if (sort !== null) {
        newParams.set('order', 'desc');
      } else {
        newParams.set('sort', sortType);
      }
    } else {
      newParams.delete('order');
      newParams.set('sort', sortType);
    }

    return newParams.toString();
  };

  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable is-narrow is-fullwidth"
    >
      <thead>
        <tr>
          <th>
            <span className="is-flex is-flex-wrap-nowrap">
              Name
              <Link to={{ search: handleClick('name') }}>
                <span className="icon">
                  <i
                    className={clsx(
                      sort === 'name'
                        ? order
                          ? 'fa-sort-down'
                          : 'fa-sort-up'
                        : 'fa-sort',
                      'fas',
                    )}
                  />
                </span>
              </Link>
            </span>
          </th>

          <th>
            <span className="is-flex is-flex-wrap-nowrap">
              Sex
              <Link to={{ search: handleClick('sex') }}>
                <span className="icon">
                  <i
                    className={clsx(
                      sort === 'sex'
                        ? order
                          ? 'fa-sort-down'
                          : 'fa-sort-up'
                        : 'fa-sort',
                      'fas',
                    )}
                  />
                </span>
              </Link>
            </span>
          </th>

          <th>
            <span className="is-flex is-flex-wrap-nowrap">
              Born
              <Link to={{ search: handleClick('born') }}>
                <span className="icon">
                  <i
                    className={clsx(
                      sort === 'born'
                        ? order
                          ? 'fa-sort-down'
                          : 'fa-sort-up'
                        : 'fa-sort',
                      'fas',
                    )}
                  />
                </span>
              </Link>
            </span>
          </th>

          <th>
            <span className="is-flex is-flex-wrap-nowrap">
              Died
              <Link to={{ search: handleClick('died') }}>
                <span className="icon">
                  <i
                    className={clsx(
                      sort === 'died'
                        ? order
                          ? 'fa-sort-down'
                          : 'fa-sort-up'
                        : 'fa-sort',
                      'fas',
                    )}
                  />
                </span>
              </Link>
            </span>
          </th>

          <th>Mother</th>
          <th>Father</th>
        </tr>
      </thead>

      <tbody>
        {people.map((person: Person, index: number) => {
          return <PersonLink key={index} person={person} />;
        })}
      </tbody>
    </table>
  );
};
