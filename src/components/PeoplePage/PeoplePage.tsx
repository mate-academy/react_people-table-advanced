import { PeopleFilters } from "../PeopleFilters/PeopleFilters";
import { Loader } from "../Loader";
import { PeopleTable } from "../PeopleTable/PeopleTable";
import { useEffect, useMemo, useState } from "react";
import { getPeople } from "../../api";
import { Person } from "../../types";
import { useSearchParams } from "react-router-dom";
import { peopleFilter } from "../../utils/peopleFilter";

export const PeoplePage = () => {
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const [searchParams] = useSearchParams();
  const sex: string = searchParams.get("sex") || "";
  const query: string = searchParams.get("query") || "";
  const centuries = useMemo(
    () => searchParams.getAll("centuries"),
    [searchParams],
  );

  useEffect(() => {
    setLoading(true);
    setHasError(false);

    getPeople()
      .then((receivedPeople) => {
        setPeople(peopleFilter(receivedPeople, sex, query, centuries));
      })
      .catch(() => setHasError(true))
      .finally(() => setLoading(false));
  }, [sex, query, centuries]);

  return (
    <>
      <h1 className="title">People Page</h1>

      <div className="block">
        <div className="columns is-desktop is-flex-direction-row-reverse">
          {!loading && !hasError && (
            <>
              <div className="column is-7-tablet is-narrow-desktop">
                <PeopleFilters />
              </div>
            </>
          )}

          <div className="column">
            <div className="box table-container">
              {loading && <Loader />}

              {!loading && hasError && (
                <p data-cy="peopleLoadingError" className="has-text-danger">
                  Something went wrong
                </p>
              )}

              {!loading && !hasError && people.length === 0 && (
                <p data-cy="noPeopleMessage">
                  There are no people on the server
                </p>
              )}

              {!loading && !hasError && people.length > 0 && (
                <PeopleTable people={people} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
