import classNames from 'classnames';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Person } from '../types';
import { getSearchWith } from '../utils/searchHelper';
import { SearchLink } from './SearchLink';

type Props = {
  people: Person[];
};

type SortField = 'name' | 'sex' | 'born' | 'died';

export const PeopleTable: React.FC<Props> = ({ people }) => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const sort = searchParams.get('sort');
  const order = searchParams.get('order');

  const getSortParams = (field: SortField) => {
    if (sort !== field) {
      return { sort: field, order: null };
    }

    if (order !== 'desc') {
      return { sort: field, order: 'desc' };
    }

    return { sort: null, order: null };
  };

  const getSortIcon = (field: SortField) => {
    if (sort !== field) {
      return 'fas fa-sort';
    }

    return order === 'desc' ? 'fas fa-sort-down' : 'fas fa-sort-up';
  };

  const personLink = (person: Person) => ({
    pathname: `/people/${person.slug}`,
    search: getSearchWith(searchParams, {}),
  });

  const renderParent = (name: string | null) => {
    if (!name) {
      return '-';
    }

    const parent = people.find(person => person.name === name);

    if (!parent) {
      return name;
    }

    return (
      <Link
        to={personLink(parent)}
        className={classNames({ 'has-text-danger': parent.sex === 'f' })}
      >
        {parent.name}
      </Link>
    );
  };

  const renderSortHeading = (field: SortField, label: string) => (
    <th>
      <span className="is-flex is-flex-wrap-nowrap">
        {label}
        <SearchLink params={getSortParams(field)}>
          <span className="icon">
            <i className={getSortIcon(field)} />
          </span>
        </SearchLink>
      </span>
    </th>
  );

  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable is-narrow is-fullwidth"
    >
      <thead>
        <tr>
          {renderSortHeading('name', 'Name')}
          {renderSortHeading('sex', 'Sex')}
          {renderSortHeading('born', 'Born')}
          {renderSortHeading('died', 'Died')}
          <th>Mother</th>
          <th>Father</th>
        </tr>
      </thead>

      <tbody>
        {people.map(person => (
          <tr
            key={person.slug}
            data-cy="person"
            className={classNames({
              'has-background-warning': person.slug === slug,
            })}
          >
            <td>
              <Link
                to={personLink(person)}
                className={classNames({
                  'has-text-danger': person.sex === 'f',
                })}
              >
                {person.name}
              </Link>
            </td>
            <td>{person.sex}</td>
            <td>{person.born}</td>
            <td>{person.died}</td>
            <td>{renderParent(person.motherName)}</td>
            <td>{renderParent(person.fatherName)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
