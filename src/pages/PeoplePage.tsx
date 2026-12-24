import React, { useEffect, useState } from 'react';

import { getPeople } from '../api';
import { Person } from '../types';
import { Loader } from '../components/Loader';

import { PeopleTable } from '../components/PeopleTable/PeopleTable';
import { PeopleFilters } from '../components/PeopleFilters';

export const PeoplePage: React.FC = () => {
  const [people, setPeople] = useState<Person[] | []>([]);

  const [isLoading, setIsLoading] = useState(false);
  const [isSuccessPeople, setIsSuccessPeople] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    getPeople()
      .then(peopleFromServer => {
        setPeople([...peopleFromServer]);
        setIsSuccessPeople(true);
      })
      .catch(() => {
        setIsSuccessPeople(false);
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
          <div className="column is-7-tablet is-narrow-desktop">
            {!isLoading && isSuccessPeople && <PeopleFilters />}
          </div>

          <div className="column">
            <div className="box table-container">
              {isLoading && <Loader />}

              {!isSuccessPeople && !isLoading && (
                <p data-cy="peopleLoadingError" className="has-text-danger">
                  Something went wrong
                </p>
              )}

              {people.length === 0 && !isLoading && isSuccessPeople && (
                <p data-cy="noPeopleMessage">
                  There are no people on the server
                </p>
              )}

              {people.length !== 0 && !isLoading && isSuccessPeople && (
                <PeopleTable people={people} isLoading={isLoading} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
