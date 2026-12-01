/* eslint-disable @typescript-eslint/indent */
import { Person } from '../../types';
import classNames from 'classnames';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { PersonLink } from '../PersonLink/PersonLink';
import { getSearchWith } from '../../utils/searchHelper';
import type { MouseEvent } from 'react';

type Props = {
  users: Person[];
};

export const People = ({ users }: Props) => {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get('sort');
  const order = searchParams.get('order');
  const sortFields = ['name', 'sex', 'born', 'died'] as const;
  const activeSort = sortFields.find(field => field === sort) || null;
  const activeOrder = order === 'desc' ? 'desc' : 'asc';

  const sortedUsers = activeSort
    ? [...users].sort((a, b) =>
        (() => {
          const aValue = a[activeSort];
          const bValue = b[activeSort];
          const comparison =
            typeof aValue === 'number' && typeof bValue === 'number'
              ? aValue - bValue
              : String(aValue).localeCompare(String(bValue));

          return activeOrder === 'asc' ? comparison : -comparison;
        })(),
      )
    : users;

  const renderParent = (name: string | null) => {
    if (!name) {
      return '-';
    }

    const parent = users.find(person => person.name === name);

    return parent ? <PersonLink person={parent} /> : name;
  };

  const renderSortHeader = (
    label: string,
    field: (typeof sortFields)[number],
  ) => {
    const fieldOrder = activeSort === field ? activeOrder : null;
    const nextSort = fieldOrder === 'desc' ? null : field;
    const nextOrder = fieldOrder === 'asc' ? 'desc' : null;

    const handleSortClick = (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      setSearchParams(current => {
        const nextParams = new URLSearchParams(current);

        if (!nextSort) {
          nextParams.delete('sort');
          nextParams.delete('order');
        } else {
          nextParams.set('sort', nextSort);

          if (nextOrder) {
            nextParams.set('order', nextOrder);
          } else {
            nextParams.delete('order');
          }
        }

        return nextParams;
      });
    };

    return (
      <span className="is-flex is-flex-wrap-nowrap">
        {label}
        <Link
          to={{
            pathname: '/people',
            search: getSearchWith(searchParams, {
              sort: nextSort,
              order: nextSort ? nextOrder : null,
            }),
          }}
          onClick={handleSortClick}
        >
          <span className="icon">
            <i
              className={classNames('fas', {
                'fa-sort': fieldOrder === null,
                'fa-sort-up': fieldOrder === 'asc',
                'fa-sort-down': fieldOrder === 'desc',
              })}
            />
          </span>
        </Link>
      </span>
    );
  };

  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable is-narrow is-fullwidth"
    >
      <thead>
        <tr>
          <th>{renderSortHeader('Name', 'name')}</th>

          <th>{renderSortHeader('Sex', 'sex')}</th>

          <th>{renderSortHeader('Born', 'born')}</th>

          <th>{renderSortHeader('Died', 'died')}</th>

          <th>Mother</th>
          <th>Father</th>
        </tr>
      </thead>

      <tbody>
        {sortedUsers.map(user => (
          <tr
            data-cy="person"
            key={user.slug}
            className={classNames({
              'has-background-warning': user.slug === slug,
            })}
          >
            <td>
              <PersonLink person={user} />
            </td>

            <td>{user.sex}</td>
            <td>{user.born}</td>
            <td>{user.died}</td>
            <td>{renderParent(user.motherName)}</td>
            <td>{renderParent(user.fatherName)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
