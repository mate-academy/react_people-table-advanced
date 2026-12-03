import { Person } from '../types';

type SortField = 'name' | 'sex' | 'born' | 'died';

type SortParams = {
  sort: string | null;
  order: string | null;
};

type FilterParams = {
  sex: string | null;
  query: string;
  centuries: string[];
};

function getCentury(born: number): string {
  return String(Math.ceil(born / 100));
}

export function filterPeople(
  people: Person[],
  { sex, query, centuries }: FilterParams,
): Person[] {
  const normalizedQuery = query.trim().toLowerCase();

  return people.filter(person => {
    if (sex && person.sex !== sex) {
      return false;
    }

    if (centuries.length > 0) {
      const century = getCentury(person.born);

      if (!centuries.includes(century)) {
        return false;
      }
    }

    if (normalizedQuery) {
      const matchesName = person.name.toLowerCase().includes(normalizedQuery);
      const matchesMother = person.motherName
        ? person.motherName.toLowerCase().includes(normalizedQuery)
        : false;
      const matchesFather = person.fatherName
        ? person.fatherName.toLowerCase().includes(normalizedQuery)
        : false;

      if (!matchesName && !matchesMother && !matchesFather) {
        return false;
      }
    }

    return true;
  });
}

export function sortPeople(
  people: Person[],
  sort: string | null,
  order: string | null,
): Person[] {
  if (!sort) {
    return people;
  }

  const sortField = sort as SortField;
  const direction = order === 'desc' ? -1 : 1;

  return [...people].sort((a, b) => {
    switch (sortField) {
      case 'name':
        return a.name.localeCompare(b.name) * direction;

      case 'sex':
        return a.sex.localeCompare(b.sex) * direction;

      case 'born':
        return (a.born - b.born) * direction;

      case 'died':
        return (a.died - b.died) * direction;

      default:
        return 0;
    }
  });
}

export function getNextSortParams(
  currentSort: string | null,
  currentOrder: string | null,
  field: SortField,
): SortParams {
  if (currentSort !== field) {
    return { sort: field, order: null };
  }

  if (!currentOrder) {
    return { sort: field, order: 'desc' };
  }

  return { sort: null, order: null };
}

export function getSortIconClass(
  currentSort: string | null,
  currentOrder: string | null,
  field: SortField,
): string {
  if (currentSort !== field) {
    return 'fa-sort';
  }

  return currentOrder === 'desc' ? 'fa-sort-down' : 'fa-sort-up';
}
