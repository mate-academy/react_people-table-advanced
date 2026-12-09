import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';

import { getPeople } from '../api';
import { Person } from '../types/Person';

import { Loader } from '../components/Loader';
import { PeopleTable } from '../components/PeopleTable';
import { NameFilter } from '../components/NameFilter';
import { CenturyFilter } from '../components/CenturyFilter';

export const PeoplePage = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const { slug } = useParams();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    getPeople()
      .then(setPeople)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const filteredPeople = useMemo(() => {
    const query = searchParams.get('query')?.toLowerCase() || '';

    const centuries = searchParams.getAll('centuries');

    return people.filter(person => {
      const matchesQuery =
        !query ||
        person.name.toLowerCase().includes(query) ||
        (person.motherName || '').toLowerCase().includes(query) ||
        (person.fatherName || '').toLowerCase().includes(query);

      const century = String(Math.ceil(person.born / 100));

      const matchesCentury =
        centuries.length === 0 || centuries.includes(century);

      return matchesQuery && matchesCentury;
    });
  }, [people, searchParams]);

  return (
    <>
      <h1 className="title">People Page</h1>

      <div className="block">
        {loading && <Loader />}

        {error && (
          <p data-cy="peopleLoadingError" className="has-text-danger">
            Something went wrong
          </p>
        )}

        {!loading && !error && (
          <div className="columns">
            <aside className="column is-3">
              <div className="box">
                <NameFilter />

                <CenturyFilter people={people} />
              </div>
            </aside>

            <div className="column">
              {people.length === 0 ? (
                <div className="box">
                  <p data-cy="noPeopleMessage">
                    There are no people on the server
                  </p>
                </div>
              ) : (
                <div className="box table-container">
                  <PeopleTable
                    people={filteredPeople}
                    selectedPersonSlug={slug}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
