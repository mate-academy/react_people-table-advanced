/* eslint-disable jsx-a11y/control-has-associated-label */
import { useParams, useSearchParams } from 'react-router-dom';
import { PersonLink } from './PersonLink';
import { SearchLink } from './SearchLink';
import { Person } from '../types';
import { SearchParams } from '../utils/searchHelper';

const SORT_COLUMNS = [
  { title: 'Name', field: 'name' },
  { title: 'Sex', field: 'sex' },
  { title: 'Born', field: 'born' },
  { title: 'Died', field: 'died' },
];

type Props = {
  people: Person[];
};

export const PeopleTable: React.FC<Props> = ({ people }) => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();

  const sort = searchParams.get('sort');
  const isDesc = searchParams.get('order') === 'desc';

  // ascending -> descending -> disabled
  const getSortParams = (field: string): SearchParams => {
    if (sort !== field) {
      return { sort: field, order: null };
    }

    return isDesc ? { sort: null, order: null } : { order: 'desc' };
  };

  const getSortIcon = (field: string) => {
    if (sort !== field) {
      return 'fas fa-sort';
    }

    return isDesc ? 'fas fa-sort-down' : 'fas fa-sort-up';
  };

  const renderParent = (parent: Person | undefined, name: string | null) =>
    parent ? <PersonLink person={parent} /> : name || '-';

  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable is-narrow is-fullwidth"
    >
      <thead>
        <tr>
          {SORT_COLUMNS.map(({ title, field }) => (
            <th key={field}>
              <span className="is-flex is-flex-wrap-nowrap">
                {title}
                <SearchLink params={getSortParams(field)}>
                  <span className="icon">
                    <i className={getSortIcon(field)} />
                  </span>
                </SearchLink>
              </span>
            </th>
          ))}

          <th>Mother</th>
          <th>Father</th>
        </tr>
      </thead>

      <tbody>
        {people.map(person => (
          <tr
            key={person.slug}
            data-cy="person"
            className={person.slug === slug ? 'has-background-warning' : ''}
          >
            <td>
              <PersonLink person={person} />
            </td>
            <td>{person.sex}</td>
            <td>{person.born}</td>
            <td>{person.died}</td>
            <td>{renderParent(person.mother, person.motherName)}</td>
            <td>{renderParent(person.father, person.fatherName)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
