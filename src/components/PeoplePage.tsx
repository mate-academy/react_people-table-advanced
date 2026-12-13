import { useEffect, useState } from 'react';
import { Loader } from './Loader';
import { Person } from '../types';
import { getPeople } from '../api';
import { PeopleTable } from './PeopleTable';
import { PeopleFilters } from './PeopleFilters';
import { useSearchParams } from 'react-router-dom';

export const PeoplePage = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [params] = useSearchParams();

  useEffect(() => {
    getPeople()
      .then(response => {
        const withPerents = response.map(person => {
          const result = person;

          response.forEach(item => {
            if (item.name === person.fatherName) {
              result.father = item;
            }

            if (item.name === person.motherName) {
              result.mother = item;
            }
          });

          return result;
        });

        setPeople(withPerents);
      })
      .catch(() => {
        setIsError(true);
      })
      .finally(() => setIsLoading(false));
  }, []);

  let filteredPeople: Person[] = [];

  for (const person of people) {
    if (Array.from(params.keys()).length === 0) {
      filteredPeople = people;

      break;
    }

    const sexParams = params.get('sex');
    const centuryParams = params.getAll('centuries');
    const queryParams = params.get('query');
    const isSex = () => {
      if (sexParams === null) {
        return true;
      }

      return sexParams === person.sex;
    };

    const isCentury = () => {
      const personCentury = Math.ceil(+person.born / 100);

      if (centuryParams.length === 0) {
        return true;
      }

      if (centuryParams.includes(`${personCentury}`)) {
        return true;
      }

      return false;
    };

    const mother = person.motherName || '';
    const father = person.fatherName || '';

    const isQuery = () => {
      if (queryParams === null) {
        return true;
      }

      return (
        person.name.toLowerCase().includes(queryParams.trim().toLowerCase()) ||
        father.toLowerCase().includes(queryParams.trim().toLowerCase()) ||
        mother.toLowerCase().includes(queryParams.trim().toLowerCase())
      );
    };

    if (isSex() && isCentury() && isQuery()) {
      filteredPeople.push(person);
    }
  }

  const sortedPeople = () => {
    const sort = params.get('sort');
    const order = params.get('order');

    if (sort) {
      if (sort === 'born' || sort === 'died') {
        const result = [...filteredPeople].sort(
          (item1, item2) => item1[sort] - item2[sort],
        );

        if (order === 'desc') {
          return result.reverse();
        }

        return result;
      } else if (sort === 'name' || sort === 'sex') {
        const result = [...filteredPeople].sort((item1, item2) =>
          item1[sort].localeCompare(item2[sort]),
        );

        if (order === 'desc') {
          return result.reverse();
        }

        return result;
      }
    }

    return filteredPeople;
  };

  return (
    <>
      <h1 className="title">People Page</h1>

      <div className="block">
        {isLoading ? (
          <Loader />
        ) : isError ? (
          <p data-cy="peopleLoadingError" className="has-text-danger">
            Something went wrong
          </p>
        ) : people.length === 0 ? (
          <p data-cy="noPeopleMessage">There are no people on the server</p>
        ) : (
          <div className="columns is-desktop is-flex-direction-row-reverse">
            <div className="column is-7-tablet is-narrow-desktop">
              <PeopleFilters />
            </div>

            <div className="column">
              <div className="box table-container">
                <>
                  <PeopleTable people={sortedPeople()} />
                </>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
