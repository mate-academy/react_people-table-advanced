import React, { useMemo } from 'react';
import classNames from 'classnames';
import { useSearchParams } from 'react-router-dom';
import { Person } from '../types';
import { PersonLink } from './PersonLink';
import { NoPeopleOnServer } from '../Error/NoPeopleOnServer';
import { SearchLink } from './SearchLink';
import {
  filterPeople,
  sortPeople,
  getNextSortParams,
  getSortIconClass,
} from '../utils/sortAndFilterPeople';

type Props = {
  people: Person[];
  selectedPerson?: string | null;
};

type SortField = 'name' | 'sex' | 'born' | 'died';

const SORTABLE_COLUMNS: { label: string; field: SortField }[] = [
  { label: 'Name', field: 'name' },
  { label: 'Sex', field: 'sex' },
  { label: 'Born', field: 'born' },
  { label: 'Died', field: 'died' },
];

export const PeopleTable: React.FC<Props> = ({ people, selectedPerson }) => {
  const [searchParams] = useSearchParams();

  const sort = searchParams.get('sort');
  const order = searchParams.get('order');
  const paramsKey = searchParams.toString();

  const visiblePeople = useMemo(() => {
    const params = new URLSearchParams(paramsKey);
    const sex = params.get('sex');
    const query = params.get('query') ?? '';
    const centuries = params.getAll('centuries');
    const currentSort = params.get('sort');
    const currentOrder = params.get('order');

    const filtered = filterPeople(people, {
      sex,
      query,
      centuries,
    });

    return sortPeople(filtered, currentSort, currentOrder);
  }, [people, paramsKey]);

  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable is-narrow is-fullwidth"
    >
      {visiblePeople.length === 0 ? (
        <thead>
          <NoPeopleOnServer />
        </thead>
      ) : (
        <thead>
          <tr>
            {SORTABLE_COLUMNS.map(({ label, field }) => (
              <th key={field}>
                <span className="is-flex is-flex-wrap-nowrap">
                  {label}
                  <SearchLink params={getNextSortParams(sort, order, field)}>
                    <span className="icon">
                      <i
                        className={classNames(
                          'fas',
                          getSortIconClass(sort, order, field),
                        )}
                      />
                    </span>
                  </SearchLink>
                </span>
              </th>
            ))}

            <th>Mother</th>
            <th>Father</th>
          </tr>
        </thead>
      )}

      <tbody>
        {visiblePeople.map(person => {
          const mother = people.find(p => p.name === person.motherName);
          const father = people.find(p => p.name === person.fatherName);

          return (
            <tr
              data-cy="person"
              key={person.slug}
              className={classNames('', {
                'has-background-warning': person.slug === selectedPerson,
              })}
            >
              <td>
                <PersonLink person={person} />
              </td>

              <td>{person.sex}</td>
              <td>{person.born}</td>
              <td>{person.died}</td>

              <td>
                {mother ? (
                  <PersonLink person={mother} />
                ) : (
                  <span>{person.motherName || '-'}</span>
                )}
              </td>

              <td>
                {father ? (
                  <PersonLink person={father} />
                ) : (
                  <span>{person.fatherName || '-'}</span>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};
