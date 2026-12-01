import { Person } from '../types';

export function peopleFilter(
  people: Person[],
  sex: string = '',
  query: string = '',
  centuries: string[] = [],
): Person[] {
  if (sex === '' && query === '' && centuries.length === 0) {
    return people;
  }

  const queryLower = query.toLocaleLowerCase();

  return people.filter(person => {
    const matchesSex = !sex || person.sex === sex;
    const matchesQuery =
      !query ||
      person.name.toLocaleLowerCase().includes(queryLower) ||
      person.fatherName?.toLocaleLowerCase().includes(queryLower) ||
      person.motherName?.toLocaleLowerCase().includes(queryLower);
    const matchesCentury =
      centuries.length === 0 ||
      centuries.includes(String(Math.ceil(person.born / 100)));

    return matchesSex && matchesQuery && matchesCentury;
  });
}
