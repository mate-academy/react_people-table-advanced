import React from 'react';
import cn from 'classnames';
import { useParams, useSearchParams } from 'react-router-dom';

import { Person } from '../../types';
import { PersonLink } from '../PersonLink';

type Props = {
  people: Person[];
};

type PersonNumberKey = 'born' | 'died';

export const PeopleTableBody: React.FC<Props> = ({ people }) => {
  const { slug } = useParams();

  const [searchParams] = useSearchParams();

  const typeSort = searchParams.get('sort');
  const typeOrder = searchParams.get('order') || 'asc';

  const handleSortName = (sortBy: string): Person[] => {
    if (sortBy === 'asc') {
      return [...people].sort((a: Person, b: Person) => {
        return a.name.localeCompare(b.name);
      });
    } else if (sortBy === 'desc') {
      return [...people].sort((a: Person, b: Person) => {
        return b.name.localeCompare(a.name);
      });
    } else {
      return [...people];
    }
  };

  const handleSortSex = (sortBy: string): Person[] => {
    const filteredM = [...people].filter(
      filteredPerson => filteredPerson.sex === 'm',
    );
    const filteredF = [...people].filter(
      filteredPerson => filteredPerson.sex === 'f',
    );

    if (sortBy === 'asc') {
      return [...filteredF, ...filteredM];
    } else if (sortBy === 'desc') {
      return [...filteredM, ...filteredF];
    } else {
      return [...people];
    }
  };

  const handleNumber = (
    sortBy: string,
    property: PersonNumberKey,
  ): Person[] => {
    if (sortBy === 'asc') {
      return [...people].sort(
        (a: Person, b: Person) => a[property] - b[property],
      );
    } else if (sortBy === 'desc') {
      return [...people].sort(
        (a: Person, b: Person) => b[property] - a[property],
      );
    } else {
      return [...people];
    }
  };

  const handleFilter = (): Person[] => {
    switch (typeSort) {
      case 'name':
        return handleSortName(typeOrder);
      case 'sex':
        return handleSortSex(typeOrder);
      case 'born':
        return handleNumber(typeOrder, 'born');
      case 'died':
        return handleNumber(typeOrder, 'died');
      default:
        return people;
    }
  };

  const sortedPeople: Person[] = handleFilter();

  return (
    <tbody>
      {sortedPeople.map((person, index) => {
        const mother = people.find(
          personFind => personFind.name === person.motherName,
        );
        const father = people.find(
          personFind => personFind.name === person.fatherName,
        );

        return (
          <tr
            key={index}
            data-cy="person"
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
              {mother ? (
                <PersonLink person={mother} />
              ) : person.motherName ? (
                person.motherName
              ) : (
                '-'
              )}
            </td>
            <td>
              {father ? (
                <PersonLink person={father} />
              ) : person.fatherName ? (
                person.fatherName
              ) : (
                '-'
              )}
            </td>
          </tr>
        );
      })}
    </tbody>
  );
};
