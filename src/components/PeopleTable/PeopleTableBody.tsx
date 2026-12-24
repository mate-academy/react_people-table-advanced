import React, { useEffect } from 'react';
import cn from 'classnames';
import { useParams, useSearchParams } from 'react-router-dom';

import { Person } from '../../types';
import { PersonLink } from '../PersonLink';

type Props = {
  people: Person[];
  isMatchFilter: true | false;
  handleMatchFilter: (value: boolean) => void;
};

type PersonNumberKey = 'born' | 'died';

export const PeopleTableBody: React.FC<Props> = ({
  people,
  isMatchFilter,
  handleMatchFilter,
}) => {
  const { slug } = useParams();

  const [searchParams] = useSearchParams();
  const typeSort = searchParams.get('sort') || '';
  const typeOrder = searchParams.get('order') || 'asc';

  const filterBySex = searchParams.get('sex') || '';
  const filterByQuery = searchParams.get('query') || '';

  const filterByCenturies = searchParams.getAll('centuries') || [];

  const handleSortName = (sortBy: string): Person[] => {
    const startValues = [...people];

    if (sortBy === 'asc') {
      return startValues.sort((a: Person, b: Person) => {
        const aName = a.name.toLowerCase();
        const bName = b.name.toLowerCase();

        return aName.localeCompare(bName);
      });
    } else if (sortBy === 'desc') {
      return startValues.sort((a: Person, b: Person) => {
        const aName = a.name.toLowerCase();
        const bName = b.name.toLowerCase();

        return bName.localeCompare(aName);
      });
    } else {
      return startValues;
    }
  };

  const handleSortSex = (sortBy: string): Person[] => {
    const startValues = [...people];

    const filteredM = startValues.filter(
      filteredPerson => filteredPerson.sex === 'm',
    );
    const filteredF = startValues.filter(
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
    const startValues = [...people];

    if (sortBy === 'asc') {
      return startValues.sort(
        (a: Person, b: Person) => a[property] - b[property],
      );
    } else if (sortBy === 'desc') {
      return startValues.sort(
        (a: Person, b: Person) => b[property] - a[property],
      );
    } else {
      return startValues;
    }
  };

  const handleSearchNames = (sortedPeople: Person[]) => {
    if (filterByQuery === '') {
      return sortedPeople;
    } else {
      return sortedPeople.filter(person => {
        const queryPersonName = person.name
          .toLowerCase()
          .includes(filterByQuery.toLowerCase());

        const motherName = person?.motherName;
        const fatherName = person?.fatherName;

        const queryPersonMotherName = motherName
          ? motherName.toLowerCase().includes(filterByQuery.toLowerCase())
          : false;
        const queryPersonFatherName = fatherName
          ? fatherName.toLowerCase().includes(filterByQuery.toLowerCase())
          : false;

        return (
          queryPersonName || queryPersonMotherName || queryPersonFatherName
        );
      });
    }
  };

  const handleFilterSex = (
    sortBy: string,
    sortedPeople: Person[],
  ): Person[] => {
    if (sortBy === 'f') {
      const filteredF = sortedPeople.filter(
        filteredPerson => filteredPerson.sex === 'f',
      );

      return filteredF;
    } else if (sortBy === 'm') {
      const filteredM = sortedPeople.filter(
        filteredPerson => filteredPerson.sex === 'm',
      );

      return filteredM;
    } else {
      return [...people];
    }
  };

  const handleFilterCenturies = (sortedPeople: Person[]) => {
    const numberToCenturies = filterByCenturies.map(value => {
      const startCentury = (+value - 1) * 100 + 1;
      const endCentury = +value * 100;

      return [startCentury, endCentury];
    });

    return sortedPeople
      .map(person => {
        if (
          numberToCenturies.some(
            ([startCentury, endCentury]) =>
              person.born >= startCentury && person.born <= endCentury,
          )
        ) {
          return person;
        }
      })
      .filter(person => person !== undefined);
  };

  const handleSort = (): Person[] => {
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
        return [...people];
    }
  };

  const handleFilter = (sortedPeople: Person[]): Person[] => {
    let copySortedPeople = [...sortedPeople];

    if (filterBySex === 'f' || filterBySex === 'm') {
      copySortedPeople = handleFilterSex(filterBySex, copySortedPeople);
    }

    if (filterByQuery !== '') {
      copySortedPeople = handleSearchNames(copySortedPeople);
    }

    if (filterByCenturies.length > 0) {
      copySortedPeople = handleFilterCenturies(copySortedPeople);
    }

    return copySortedPeople;
  };

  const sortedPeople: Person[] = handleSort();

  const filteredPeople: Person[] = handleFilter(sortedPeople);

  useEffect(() => {
    if (filteredPeople.length === 0) {
      handleMatchFilter(true);
    } else {
      handleMatchFilter(false);
    }
  }, [filteredPeople.length, handleMatchFilter]);

  return (
    <tbody>
      <tr>
        <td>
          {isMatchFilter && (
            <p>There are no people matching the current search criteria</p>
          )}
        </td>
      </tr>
      {filteredPeople.map((person, index) => {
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
