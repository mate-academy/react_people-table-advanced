import React from 'react';
import cn from 'classnames';
import { Link, useSearchParams } from 'react-router-dom';

type Props = {};

export const personKeys = ['Name', 'Sex', 'Born', 'Died', 'Mother', 'Father'];

/* eslint-disable jsx-a11y/control-has-associated-label */
export const PeopleTableHeader: React.FC<Props> = ({}) => {
  const [searchParams] = useSearchParams();

  const typeSort = searchParams.get('sort');
  const typeOrder = searchParams.get('order');

  return (
    <thead>
      <tr>
        {personKeys.map((headerName, index) => {
          const currLink = headerName.toLowerCase();

          const isSorted = typeSort === currLink;
          const isUp = isSorted && typeOrder !== 'desc';
          const isDown = isSorted && typeOrder === 'desc';

          const handleLink = () => {
            const newParams = new URLSearchParams(searchParams);

            if (!isSorted) {
              newParams.set('sort', currLink);
              newParams.delete('order');
            } else if (isUp) {
              newParams.append('order', 'desc');
            } else if (isDown) {
              newParams.delete('order');
              newParams.delete('sort');
            }

            return newParams.toString();
          };

          return (
            <th key={index}>
              {headerName !== 'Mother' && headerName !== 'Father' ? (
                <span className="is-flex is-flex-wrap-nowrap">
                  {headerName}
                  <Link to={{ search: handleLink() }}>
                    <span className="icon">
                      <i
                        className={cn('fas', {
                          'fa-sort': !isSorted,
                          'fa-sort-up': isUp,
                          'fa-sort-down': isDown,
                        })}
                      />
                    </span>
                  </Link>
                </span>
              ) : (
                headerName
              )}
            </th>
          );
        })}
      </tr>
    </thead>
  );
};
