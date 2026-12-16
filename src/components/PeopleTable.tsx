import { Link, useLocation } from 'react-router-dom';
import { Person } from '../types/Person';

type Props = {
  people: Person[];
};

export const PeopleTable = ({ people }: Props) => {
  const location = useLocation();

  const getPersonLink = (slug: string) => ({
    pathname: `/people/${slug}`,
    search: location.search,
  });

  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable is-narrow is-fullwidth"
    >
      <thead>
        <tr>
          <th>Name</th>
          <th>Sex</th>
          <th>Born</th>
          <th>Died</th>
          <th>Mother</th>
          <th>Father</th>
        </tr>
      </thead>

      <tbody>
        {people.map(person => (
          <tr data-cy="person" key={person.slug}>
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
              {person.mother ? (
                <Link
                  className="has-text-danger"
                  to={getPersonLink(person.mother.slug)}
                >
                  {person.mother.name}
                </Link>
              ) : (
                person.motherName || '-'
              )}
            </td>

            <td>
              {person.father ? (
                <Link to={getPersonLink(person.father.slug)}>
                  {person.father.name}
                </Link>
              ) : (
                person.fatherName || '-'
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
