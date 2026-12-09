import { useSearchParams } from 'react-router-dom';

import { Person } from '../types/Person';
import { PersonLink } from './PersonLink';

type Props = {
  people: Person[];
  selectedPersonSlug?: string;
};

type SortField = 'name' | 'sex' | 'born' | 'died';

export const PeopleTable = ({ people, selectedPersonSlug }: Props) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const sortField = searchParams.get('sort') as SortField | null;
  const order = searchParams.get('order');

  const findPerson = (name: string | null) => {
    return people.find(person => person.name === name);
  };

  const handleSort = (field: SortField) => {
    const params = new URLSearchParams(searchParams);

    if (sortField !== field) {
      params.set('sort', field);
      params.delete('order');
    } else if (order !== 'desc') {
      params.set('order', 'desc');
    } else {
      params.delete('sort');
      params.delete('order');
    }

    setSearchParams(params);
  };

  const sortedPeople = [...people];

  if (sortField && ['name', 'sex', 'born', 'died'].includes(sortField)) {
    sortedPeople.sort((a, b) => {
      const first = a[sortField];
      const second = b[sortField];

      let result: number;

      if (typeof first === 'string' && typeof second === 'string') {
        result = first.localeCompare(second);
      } else {
        result = Number(first) - Number(second);
      }

      return order === 'desc' ? -result : result;
    });
  }

  const getArrow = (field: SortField) => {
    if (sortField !== field) {
      return '';
    }

    return order === 'desc' ? ' ↓' : ' ↑';
  };

  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable is-narrow is-fullwidth"
    >
      <thead>
        <tr>
          <th>
            <span>Name</span>
            <button
              type="button"
              data-cy="nameSort"
              onClick={() => handleSort('name')}
            >
              {getArrow('name')}
            </button>
          </th>

          <th>
            Sex
            <button
              type="button"
              data-cy="sexSort"
              onClick={() => handleSort('sex')}
            >
              {getArrow('sex')}
            </button>
          </th>

          <th>
            Born
            <button
              type="button"
              data-cy="bornSort"
              onClick={() => handleSort('born')}
            >
              {getArrow('born')}
            </button>
          </th>

          <th>
            Died
            <button
              type="button"
              data-cy="diedSort"
              onClick={() => handleSort('died')}
            >
              {getArrow('died')}
            </button>
          </th>

          <th>Mother</th>
          <th>Father</th>
        </tr>
      </thead>

      <tbody>
        {sortedPeople.map(person => (
          <tr
            key={person.slug}
            data-cy="person"
            className={
              person.slug === selectedPersonSlug ? 'has-background-warning' : ''
            }
          >
            <td>
              <PersonLink person={person} />
            </td>

            <td>{person.sex}</td>

            <td>{person.born}</td>

            <td>{person.died}</td>

            <td>
              <PersonLink
                person={findPerson(person.motherName)}
                name={person.motherName}
              />
            </td>

            <td>
              <PersonLink
                person={findPerson(person.fatherName)}
                name={person.fatherName}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
