import * as todoServese from '../api';
import { useState, useEffect } from 'react';
import { useParams, Outlet } from 'react-router-dom';

import { SomethingWentWrong } from '../Error/SomethingWentWrong';
import { PeopleFilters } from '../components/PeopleFilters';
import { PeopleTable } from '../components/PeopleTable';
import { Loader } from '../components/Loader/Loader';
import { Person } from '../types/Person';

export const PeoplePage = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const { slug } = useParams<{ slug?: string }>();
  const selectedPerson = slug ? slug : null;

  useEffect(() => {
    todoServese
      .getPeople()
      .then(setPeople)
      .catch(() => {
        setHasError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (hasError) {
    return <SomethingWentWrong />;
  }

  return (
    <>
      <h1 className="title">People Page</h1>

      <div className="block">
        <div className="columns is-desktop is-flex-direction-row-reverse">
          {loading ? (
            <div className="column">
              <div className="box table-container">
                <Loader />
              </div>
            </div>
          ) : (
            <>
              {!loading && people.length > 0 && (
                <aside className="column is-7-tablet is-narrow-desktop">
                  <PeopleFilters people={people} />
                </aside>
              )}

              <div className="column">
                <div className="box table-container">
                  <Outlet />
                  <PeopleTable
                    people={people}
                    selectedPerson={selectedPerson}
                  />
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};
