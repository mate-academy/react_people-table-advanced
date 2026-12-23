import { useEffect, useState } from 'react';
import { getPeople } from '../api';

import type { Person } from '../types/Person';
import { PeopleTable } from './PeopleTable';
import { Loader } from './Loader';
import { PeopleFilters } from './PeopleFilters';
import { useSearchParams } from 'react-router-dom';

export function PeoplePage() {
  const [people, setPeople] = useState<Person[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  const [searchParams] = useSearchParams();
  const query = searchParams.get('query') ?? '';
  const centuries = searchParams.getAll('centuries');
  const sex = searchParams.get('sex');
  const sort = searchParams.get('sort');
  const order = searchParams.get('order');

  const correctQuery = query.toLowerCase();

  const filteredPeople = (people ?? []).filter(person => {
    const queryMatch =
      person.name.toLowerCase().includes(correctQuery) ||
      (person.motherName?.toLowerCase().includes(correctQuery) ?? false) ||
      (person.fatherName?.toLowerCase().includes(correctQuery) ?? false);

    const sexMatch = sex === null || person.sex === sex;
    const bornMatch = String(Math.ceil(person.born / 100));
    const centuryMatch =
      centuries.length === 0 || centuries.includes(bornMatch);

    return queryMatch && sexMatch && centuryMatch;
  });

  const sortedPeople = [...filteredPeople].sort((a, b) => {
    let result = 0;

    switch (sort) {
      case 'name':
        result = a.name.localeCompare(b.name);
        break;

      case 'sex':
        result = a.sex.localeCompare(b.sex);
        break;

      case 'born':
        result = a.born - b.born;
        break;

      case 'died':
        result = a.died - b.died;
        break;
    }

    return order === 'desc' ? -result : result;
  });

  useEffect(() => {
    setError(false);

    getPeople()
      .then(response => {
        setPeople(response);
      })
      .catch(() => setError(true))
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  return (
    <>
      <h1 className="title">People Page</h1>

      {isLoading && <Loader />}

      {error && (
        <p data-cy="peopleLoadingError" className="has-text-danger">
          Something went wrong
        </p>
      )}

      {people && people.length === 0 && (
        <p data-cy="noPeopleMessage">There are no people on the server</p>
      )}

      {people && people.length > 0 && (
        <div className="columns">
          <div className="column is-8">
            {filteredPeople.length > 0 ? (
              <PeopleTable people={sortedPeople} />
            ) : (
              <p>here are no people matching the current search criteria</p>
            )}
          </div>

          <div className="column is-4">
            <PeopleFilters />
          </div>
        </div>
      )}
    </>
  );
}
