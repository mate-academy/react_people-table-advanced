import { Person, SortField } from '../types';

type Params = {
  sex: string | null;
  query: string;
  centuries: string[];
  sort: string | null;
  order: string | null;
};

const getCentury = (year: number) => Math.ceil(year / 100);

export const getPreparedPeople = (
  people: Person[],
  { sex, query, centuries, sort, order }: Params,
): Person[] => {
  const normalizedQuery = query.trim().toLowerCase();

  const filteredPeople = people.filter(person => {
    if (sex && person.sex !== sex) {
      return false;
    }

    if (
      centuries.length > 0 &&
      !centuries.includes(String(getCentury(person.born)))
    ) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return [person.name, person.motherName, person.fatherName].some(name =>
      name?.toLowerCase().includes(normalizedQuery),
    );
  });

  if (!sort) {
    return filteredPeople;
  }

  const sortedPeople = [...filteredPeople].sort((person1, person2) => {
    switch (sort) {
      case SortField.Name:
      case SortField.Sex:
        return person1[sort].localeCompare(person2[sort]);

      case SortField.Born:
      case SortField.Died:
        return person1[sort] - person2[sort];

      default:
        return 0;
    }
  });

  return order === 'desc' ? sortedPeople.reverse() : sortedPeople;
};
