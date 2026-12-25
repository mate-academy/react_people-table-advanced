import { Person } from '../types';

export const getPeopleWithParents = (people: Person[]): Person[] =>
  people.map(person => ({
    ...person,
    mother: people.find(({ name }) => name === person.motherName),
    father: people.find(({ name }) => name === person.fatherName),
  }));

const filterPeople = (people: Person[], searchParams: URLSearchParams) => {
  const query = (searchParams.get('query') || '').trim().toLowerCase();
  const sex = searchParams.get('sex');
  const centuries = searchParams.getAll('centuries');

  return people.filter(person => {
    const { name, motherName, fatherName, born } = person;
    const century = String(Math.ceil(born / 100));

    const matchesQuery = [name, motherName, fatherName].some(value =>
      (value || '').toLowerCase().includes(query),
    );

    return (
      matchesQuery &&
      (!sex || person.sex === sex) &&
      (!centuries.length || centuries.includes(century))
    );
  });
};

const sortPeople = (people: Person[], searchParams: URLSearchParams) => {
  const sort = searchParams.get('sort');
  const direction = searchParams.get('order') === 'desc' ? -1 : 1;

  return [...people].sort((a, b) => {
    switch (sort) {
      case 'name':
      case 'sex':
        return a[sort].localeCompare(b[sort]) * direction;

      case 'born':
      case 'died':
        return (a[sort] - b[sort]) * direction;

      default:
        return 0;
    }
  });
};

export const getVisiblePeople = (
  people: Person[],
  searchParams: URLSearchParams,
) => sortPeople(filterPeople(people, searchParams), searchParams);
