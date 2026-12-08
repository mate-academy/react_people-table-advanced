import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Loader } from './Loader';
import { ErrorMessage } from '../types/ErrorMessage';
import { PeopleTable } from './PeopleTable';
import { usePeople } from '../hooks/usePeople';
import { PeopleFilters } from './PeopleFilters';
import { Person } from '../types';

function getVisiblePeople(people: Person[], searchParams: URLSearchParams) {
  const sex = searchParams.get('sex');
  const query = searchParams.get('query');
  const centuries = searchParams.getAll('centuries');
  const sort = searchParams.get('sort');
  const order = searchParams.get('order');

  let visiblePeople = [...people];

  if (sex) {
    visiblePeople = visiblePeople.filter(person => person.sex === sex);
  }

  if (query) {
    const normalizedQuery = query.toLowerCase().trim();

    visiblePeople = visiblePeople.filter(person => {
      return [person.name, person.motherName, person.fatherName].some(name =>
        name?.toLowerCase().includes(normalizedQuery),
      );
    });
  }

  if (centuries.length > 0) {
    visiblePeople = visiblePeople.filter(person => {
      const century = Math.ceil(person.born / 100).toString();

      return centuries.includes(century);
    });
  }

  if (sort) {
    visiblePeople.sort((personA, personB) => {
      switch (sort) {
        case 'name':
        case 'sex':
          return personA[sort].localeCompare(personB[sort]);

        case 'born':
        case 'died':
          return personA[sort] - personB[sort];

        default:
          return 0;
      }
    });

    if (order === 'desc') {
      visiblePeople.reverse();
    }
  }

  return visiblePeople;
}

export const PeoplePage: React.FC = () => {
  const { people, loading, errorMessage } = usePeople();
  const [searchParams] = useSearchParams();

  const visiblePeople = useMemo(
    () => getVisiblePeople(people, searchParams),
    [people, searchParams],
  );

  return (
    <>
      <h1 className="title">People Page</h1>

      <div className="block">
        <div className="columns is-desktop is-flex-direction-row-reverse">
          {!loading && people.length > 0 && (
            <div className="column is-7-tablet is-narrow-desktop">
              <PeopleFilters />
            </div>
          )}

          <div className="column">
            <div className="box table-container">
              {loading && <Loader />}

              {errorMessage && !loading && (
                <p data-cy="peopleLoadingError" className="has-text-danger">
                  {errorMessage}
                </p>
              )}

              {people.length === 0 ? (
                !loading && (
                  <p data-cy="noPeopleMessage">
                    {ErrorMessage.NO_PEOPLE_ON_SERVER}
                  </p>
                )
              ) : (
                <PeopleTable people={visiblePeople} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
