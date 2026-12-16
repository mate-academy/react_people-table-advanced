import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Person } from '../types/Person';
import { SearchLink } from './SearchLink';

type Props = {
  people: Person[];
  selectedPersonSlug?: string;
};

type SortField = 'name' | 'sex' | 'born' | 'died';

const SORT_FIELDS: SortField[] = ['name', 'sex', 'born', 'died'];

export const PeopleTable = ({ people, selectedPersonSlug }: Props) => {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const sortField = searchParams.get('sort');
  const sortOrder = searchParams.get('order');

  const getPersonLink = (slug: string) => ({
    pathname: `/people/${slug}`,
    search: location.search,
  });

  const getSortParams = (field: SortField) => {
    if (sortField !== field) {
      return {
        sort: field,
        order: null,
      };
    }

    if (sortOrder !== 'desc') {
      return {
        sort: field,
        order: 'desc',
      };
    }

    return {
      sort: null,
      order: null,
    };
  };

  const sortedPeople = [...people].sort((personA, personB) => {
    if (!SORT_FIELDS.includes(sortField as SortField)) {
      return 0;
    }

    const field = sortField as SortField;
    const valueA = personA[field];
    const valueB = personB[field];

    let comparison = 0;

    if (typeof valueA === 'number' && typeof valueB === 'number') {
      comparison = valueA - valueB;
    } else {
      comparison = String(valueA).localeCompare(String(valueB));
    }

    return sortOrder === 'desc' ? -comparison : comparison;
  });

  const renderSortHeader = (label: string, field: SortField) => {
    const arrow =
      sortField === field ? (sortOrder === 'desc' ? ' ↓' : ' ↑') : '';

    return (
      <th>
        <SearchLink data-cy={`${field}Sort`} params={getSortParams(field)}>
          {label}
          {arrow}
        </SearchLink>
      </th>
    );
  };

  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable is-narrow is-fullwidth"
    >
      <thead>
        <tr>
          {renderSortHeader('Name', 'name')}
          {renderSortHeader('Sex', 'sex')}
          {renderSortHeader('Born', 'born')}
          {renderSortHeader('Died', 'died')}
          <th>Mother</th>
          <th>Father</th>
        </tr>
      </thead>

      <tbody>
        {sortedPeople.map(person => {
          const mother = people.find(
            candidate => candidate.name === person.motherName,
          );

          const father = people.find(
            candidate => candidate.name === person.fatherName,
          );

          return (
            <tr
              data-cy="person"
              key={person.slug}
              className={
                person.slug === selectedPersonSlug
                  ? 'has-background-warning'
                  : ''
              }
            >
              <td>
                <Link
                  className={person.sex === 'f' ? 'has-text-danger' : ''}
                  to={getPersonLink(person.slug)}
                >
                  {person.name}
                </Link>
              </td>

              <td>{person.sex}</td>
              <td>{person.born}</td>
              <td>{person.died}</td>

              <td>
                {mother ? (
                  <Link
                    className="has-text-danger"
                    to={getPersonLink(mother.slug)}
                  >
                    {person.motherName}
                  </Link>
                ) : (
                  person.motherName || '-'
                )}
              </td>

              <td>
                {father ? (
                  <Link to={getPersonLink(father.slug)}>
                    {person.fatherName}
                  </Link>
                ) : (
                  person.fatherName || '-'
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
