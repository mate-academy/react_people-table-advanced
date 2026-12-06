import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { PeopleFilters } from './PeopleFilters';
import { Loader } from './Loader';
import { PeopleTable } from './PeopleTable';
import { getPeople } from '../api';
import { Person } from '../types';
import { getPreparedPeople } from '../utils/getPreparedPeople';

export const PeoplePage = () => {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const [people, setPeople] = useState<Person[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    getPeople()
      .then(setPeople)
      .catch(() => setHasError(true))
      .finally(() => setIsLoading(false));
  }, []);

  const peopleWithParents = useMemo(
    () =>
      people.map(person => ({
        ...person,
        mother: people.find(({ name }) => name === person.motherName),
        father: people.find(({ name }) => name === person.fatherName),
      })),
    [people],
  );

  const visiblePeople = useMemo(
    () =>
      getPreparedPeople(peopleWithParents, {
        sex: searchParams.get('sex'),
        query: searchParams.get('query') || '',
        centuries: searchParams.getAll('centuries'),
        sort: searchParams.get('sort'),
        order: searchParams.get('order'),
      }),
    [peopleWithParents, searchParams],
  );

  const isLoaded = !isLoading && !hasError;
  const hasPeople = isLoaded && people.length > 0;

  return (
    <>
      <h1 className="title">People Page</h1>

      <div className="block">
        <div className="columns is-desktop is-flex-direction-row-reverse">
          {hasPeople && (
            <div className="column is-7-tablet is-narrow-desktop">
              <PeopleFilters />
            </div>
          )}

          <div className="column">
            <div className="box table-container">
              {isLoading && <Loader />}

              {!isLoading && hasError && (
                <p data-cy="peopleLoadingError" className="has-text-danger">
                  Something went wrong
                </p>
              )}

              {isLoaded && people.length === 0 && (
                <p data-cy="noPeopleMessage">
                  There are no people on the server
                </p>
              )}

              {hasPeople && visiblePeople.length === 0 && (
                <p>There are no people matching the current search criteria</p>
              )}

              {hasPeople && visiblePeople.length > 0 && (
                <PeopleTable people={visiblePeople} selectedSlug={slug} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
