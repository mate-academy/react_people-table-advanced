import { Person } from '../types';

export function getVisiblePeople(
  people: Person[],
  searchParams: URLSearchParams,
): Person[] {
  const sex = searchParams.get('sex');
  const query = searchParams.get('query')?.toLowerCase() || '';
  const centuries = searchParams.getAll('centuries');
  const sort = searchParams.get('sort');
  const order = searchParams.get('order');

  const result = people.filter(person => {
    const matchesSex = !sex || person.sex === sex;

    const matchesQuery = [
      person.name,
      person.motherName,
      person.fatherName,
    ].some(name => name?.toLowerCase().includes(query));

    const century = String(Math.ceil(person.born / 100));
    const matchesCentury = !centuries.length || centuries.includes(century);

    return matchesSex && matchesQuery && matchesCentury;
  });

  switch (sort) {
    case 'name':
    case 'sex':
      result.sort((a, b) => a[sort].localeCompare(b[sort]));
      break;

    case 'born':
    case 'died':
      result.sort((a, b) => a[sort] - b[sort]);
      break;

    default:
      return result;
  }

  return order === 'desc' ? result.reverse() : result;
}
