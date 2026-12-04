import { PeopleFilters } from './PeopleFilters';
import { Loader } from './Loader';
import { PeopleTable } from './PeopleTable';
import { useEffect, useState } from 'react';
import { getPeople } from '../api';
import { Person } from '../types';
import { useSearchParams } from 'react-router-dom';

export const PeoplePage = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [searchParams] = useSearchParams();

  const query = searchParams.get('query') || '';
  const sort = searchParams.get('sort');
  const order = searchParams.get('order');
  const normalizedQuery = query.toLowerCase();
  const centuries = searchParams.getAll('centuries');
  const sex = searchParams.get('sex');

  const isAllCorrect = people.length > 0 && !hasError && !isLoading;

  const visiblePeople = people.filter(person => {
    const isNameIncludes = person.name.toLowerCase().includes(normalizedQuery);
    const isMotherNameIncludes = person.motherName
      ?.toLowerCase()
      .includes(normalizedQuery);
    const isFatherNameIncludes = person.fatherName
      ?.toLowerCase()
      .includes(normalizedQuery);

    const century = Math.floor((person.born - 1) / 100) + 1;
    const hasPeopleCentury = centuries.includes(`${century}`);
    const matchesCentury = hasPeopleCentury || centuries.length === 0;
    const matchesSex = sex === null || person.sex === sex;

    return (
      (isNameIncludes || isMotherNameIncludes || isFatherNameIncludes) &&
      matchesCentury &&
      matchesSex
    );
  });

  const sortedPeople = [...visiblePeople].sort((person1, person2) => {
    if (sort === 'name' && order !== 'desc') {
      return person1.name.localeCompare(person2.name);
    }

    if (sort === 'name' && order === 'desc') {
      return person2.name.localeCompare(person1.name);
    }

    if (sort === 'sex' && order !== 'desc') {
      return person1.sex.localeCompare(person2.sex);
    }

    if (sort === 'sex' && order === 'desc') {
      return person2.sex.localeCompare(person1.sex);
    }

    if (sort === 'born' && order !== 'desc') {
      return person1.born - person2.born;
    }

    if (sort === 'born' && order === 'desc') {
      return person2.born - person1.born;
    }

    if (sort === 'died' && order !== 'desc') {
      return person1.died - person2.died;
    }

    if (sort === 'died' && order === 'desc') {
      return person2.died - person1.died;
    }

    return 0;
  });

  useEffect(() => {
    getPeople()
      .then(currentPeople => {
        setPeople(currentPeople);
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

              {hasError && (
                <p data-cy="peopleLoadingError" className="has-text-danger">
                  Something went wrong
                </p>
              )}

              {!isLoading && !hasError && people.length === 0 && (
                <p data-cy="noPeopleMessage">
                  There are no people on the server
                </p>
              )}

              {visiblePeople.length === 0 && isAllCorrect && (
                <p>There are no people matching the current search criteria</p>
              )}
            </div>

            {!isLoading && !hasError && visiblePeople.length > 0 && (
              <PeopleTable people={sortedPeople} />
            )}
          </div>
        </div>
      </div>
    </>
  );
};
