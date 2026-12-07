import { PeopleFilters } from './PeopleFilters';
import { Loader } from './Loader';
import { PeopleTable } from './PeopleTable';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getPeople } from '../api';
import { Person } from '../types';

export const PeoplePage = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    setIsLoading(true);
    setHasError(false);

    getPeople()
      .then(setPeople)
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
  }, []);

  const peopleWithParents = useMemo(() => {
    return people.map(person => ({
      ...person,
      mother: person.motherName
        ? people.find(parent => parent.name === person.motherName)
        : undefined,
      father: person.fatherName
        ? people.find(parent => parent.name === person.fatherName)
        : undefined,
    }));
  }, [people]);

  const visiblePeople = useMemo(() => {
    const query = searchParams.get('query')?.toLowerCase() ?? '';
    const sex = searchParams.get('sex');
    const centuries = searchParams.getAll('centuries');

    const filtered = peopleWithParents.filter(person => {
      const matchesQuery =
        !query ||
        [person.name, person.motherName, person.fatherName]
          .filter(Boolean)
          .some(value => value!.toLowerCase().includes(query));

      const matchesSex = !sex || person.sex === sex;

      const century = Math.ceil(person.born / 100).toString();
      const matchesCentury =
        centuries.length === 0 || centuries.includes(century);

      return matchesQuery && matchesSex && matchesCentury;
    });

    const sort = searchParams.get('sort');
    const order = searchParams.get('order');

    if (!sort || !['name', 'sex', 'born', 'died'].includes(sort)) {
      return filtered;
    }

    return [...filtered].sort((a, b) => {
      const aValue = a[sort as 'name' | 'sex' | 'born' | 'died'];
      const bValue = b[sort as 'name' | 'sex' | 'born' | 'died'];
      let result = 0;

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        result = aValue - bValue;
      } else {
        result = String(aValue).localeCompare(String(bValue));
      }

      return order === 'desc' ? -result : result;
    });
  }, [peopleWithParents, searchParams]);

  const hasLoadedPeople = !isLoading && !hasError && people.length > 0;

  return (
    <>
      <h1 className="title">People Page</h1>

      <div className="block">
        <div className="columns is-desktop is-flex-direction-row-reverse">
          {hasLoadedPeople && (
            <div className="column is-7-tablet is-narrow-desktop">
              <PeopleFilters />
            </div>
          )}

          <div className="column">
            <div className="box table-container">
              {isLoading && <Loader />}

              {!isLoading && hasError && (
                <p data-cy="peopleLoadingError">Something went wrong</p>
              )}

              {!isLoading && !hasError && people.length === 0 && (
                <p data-cy="noPeopleMessage">
                  There are no people on the server
                </p>
              )}

              {!isLoading &&
                !hasError &&
                people.length > 0 &&
                visiblePeople.length === 0 && (
                  <p>There are no people matching the current search criteria</p>
                )}

              {hasLoadedPeople && visiblePeople.length > 0 && (
                <PeopleTable people={visiblePeople} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
