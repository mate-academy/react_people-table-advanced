import { PeopleFilters } from './PeopleFilters';
import { Loader } from './Loader';
import { PeopleTable } from './PeopleTable';
import { useState, useEffect } from 'react';
import { Person } from '../types';
import { getPeople } from '../api';
import { useSearchParams } from 'react-router-dom';

export const PeoplePage = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('query') || '').toLowerCase();
  const centuries = searchParams.getAll('centuries');
  const sort = searchParams.get('sort');
  const order = searchParams.get('order');
  const sex = searchParams.get('sex');

  const visiblePeople = people.filter(person => {
    const matchesQuery = [
      person.name,
      person.fatherName,
      person.motherName,
    ].some(name => {
      return (name || '').toLowerCase().includes(query);
    });

    const birthCentury = String(Math.ceil(person.born / 100));
    const matchesCentury =
      centuries.length === 0 || centuries.includes(birthCentury);
    const matchesSex = !sex || person.sex === sex;

    return matchesCentury && matchesQuery && matchesSex;
  });

  const sortedPeople = [...visiblePeople];

  sortedPeople.sort((first, second) => {
    let result = 0;

    switch (sort) {
      case 'name':
      case 'sex':
        result = first[sort].localeCompare(second[sort]);
        break;
      case 'born':
      case 'died':
        result = first[sort] - second[sort];
        break;
      default:
        return 0;
    }

    return order === 'desc' ? -result : result;
  });

  useEffect(() => {
    getPeople()
      .then(loadedPeople => {
        const peopleWithParents = loadedPeople.map(person => ({
          ...person,
          mother: loadedPeople.find(
            candidate => candidate.name === person.motherName,
          ),
          father: loadedPeople.find(
            candidate => candidate.name === person.fatherName,
          ),
        }));

        setPeople(peopleWithParents);
      })
      .catch(() => {
        setHasError(true);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <>
      <h1 className="title">People Page</h1>

      <div className="block">
        <div className="columns is-desktop is-flex-direction-row-reverse">
          {!isLoading && !hasError && people.length > 0 && (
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
                (visiblePeople.length > 0 ? (
                  <PeopleTable people={sortedPeople} />
                ) : (
                  <p>
                    There are no people matching the current search criteria
                  </p>
                ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
