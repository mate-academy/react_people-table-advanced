import cn from 'classnames';
import type { Person } from '../types';
import { PersonLink } from './PersonLink';
import { useParams, useSearchParams } from 'react-router-dom';

type Props = {
  people: Person[] | undefined;
};

export function PeopleTable({ people }: Props) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { slug } = useParams();

  const sort = searchParams.get('sort');
  const order = searchParams.get('order');

  const handleSort = (field: string) => {
    const params = new URLSearchParams(searchParams);

    const currentSort = params.get('sort');
    const currentOrder = params.get('order');

    if (currentSort !== field) {
      params.set('sort', field);
      params.delete('order');
    } else if (currentOrder !== 'desc') {
      params.set('order', 'desc');
    } else {
      params.delete('sort');
      params.delete('order');
    }

    setSearchParams(params);
  };

  const sortedPeople = [...(people ?? [])].sort((a, b) => {
    let result = 0;

    switch (sort) {
      case 'name':
        result = a.name.localeCompare(b.name);
        break;

      case 'sex':
        result = a.sex.localeCompare(b.sex);
        break;

      case 'born':
        result = a.born - b.born;
        break;

      case 'died':
        result = a.died - b.died;
        break;
    }

    return order === 'desc' ? -result : result;
  });

  const getIcon = (field: string) => {
    if (sort !== field) {
      return 'fa-sort';
    }

    return order === 'desc' ? 'fa-sort-down' : 'fa-sort-up';
  };

  return (
    <>
      <div className="block">
        <div className="box table-container">
          <table
            data-cy="peopleTable"
            className="table is-striped is-hoverable is-narrow is-fullwidth"
          >
            <thead>
              <tr>
                <th>
                  <span className="is-flex is-flex-wrap-nowrap">
                    Name
                    <button
                      type="button"
                      className="button is-white is-small"
                      onClick={() => handleSort('name')}
                    >
                      <span className="icon">
                        <i className={`fas ${getIcon('name')}`} />
                      </span>
                    </button>
                  </span>
                </th>

                <th>
                  <span className="is-flex is-flex-wrap-nowrap">
                    Sex
                    <button
                      type="button"
                      className="button is-white is-small"
                      onClick={() => handleSort('sex')}
                    >
                      <span className="icon">
                        <i className={`fas ${getIcon('sex')}`} />
                      </span>
                    </button>
                  </span>
                </th>

                <th>
                  <span className="is-flex is-flex-wrap-nowrap">
                    Born
                    <button
                      type="button"
                      className="button is-white is-small"
                      onClick={() => handleSort('born')}
                    >
                      <span className="icon">
                        <i className={`fas ${getIcon('born')}`} />
                      </span>
                    </button>
                  </span>
                </th>

                <th>
                  <span className="is-flex is-flex-wrap-nowrap">
                    Died
                    <button
                      type="button"
                      className="button is-white is-small"
                      onClick={() => handleSort('died')}
                    >
                      <span className="icon">
                        <i className={`fas ${getIcon('died')}`} />
                      </span>
                    </button>
                  </span>
                </th>

                <th>Mother</th>
                <th>Father</th>
              </tr>
            </thead>

            <tbody>
              {sortedPeople?.map(person => {
                const mother = sortedPeople.find(
                  familyMember => familyMember.name === person.motherName,
                );

                const father = sortedPeople.find(
                  familyMember => familyMember.name === person.fatherName,
                );

                return (
                  <tr
                    data-cy="person"
                    key={person.slug}
                    className={cn({
                      'has-background-warning': slug === person.slug,
                    })}
                  >
                    <td>
                      <PersonLink person={person} />
                    </td>

                    <td>{person.sex}</td>
                    <td>{person.born}</td>
                    <td>{person.died}</td>
                    <td>
                      {!person.motherName ? (
                        '-'
                      ) : mother ? (
                        <PersonLink person={mother} />
                      ) : (
                        person.motherName
                      )}
                    </td>
                    <td>
                      {!person.fatherName ? (
                        '-'
                      ) : father ? (
                        <PersonLink person={father} />
                      ) : (
                        person.fatherName
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
