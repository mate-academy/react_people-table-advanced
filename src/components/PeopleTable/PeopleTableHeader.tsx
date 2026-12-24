import React from 'react';
import cn from 'classnames';
import { Link, useSearchParams } from 'react-router-dom';
import { getSearchWith } from '../../utils/searchHelper';

type Props = {};

export const personKeys = ['Name', 'Sex', 'Born', 'Died', 'Mother', 'Father'];

/* eslint-disable jsx-a11y/control-has-associated-label */
export const PeopleTableHeader: React.FC<Props> = ({}) => {
  const [searchParams] = useSearchParams();

  const typeSort = searchParams.get('sort');
  const typeOrder = searchParams.get('order');

  const handleLink = (
    currLink: string,
    isSorted: true | false,
    isUp: true | false,
    isDown: true | false,
  ) => {
    if (!isSorted) {
      return getSearchWith(searchParams, {
        sort: currLink,
        order: null,
      });
    } else if (isUp) {
      return getSearchWith(searchParams, {
        sort: currLink,
        order: 'desc',
      });
    } else if (isDown) {
      return getSearchWith(searchParams, {
        sort: null,
        order: null,
      });
    } else {
      return getSearchWith(searchParams, {
        sort: typeSort,
        order: typeOrder,
      });
    }
  };

  return (
    <thead>
      <tr>
        {personKeys.map((headerName, index) => {
          const currLink = headerName.toLowerCase();

          const isSorted = typeSort === currLink;
          const isUp = isSorted && typeOrder !== 'desc';
          const isDown = isSorted && typeOrder === 'desc';

          return (
            <th key={index}>
              {headerName !== 'Mother' && headerName !== 'Father' ? (
                <span className="is-flex is-flex-wrap-nowrap">
                  {headerName}
                  <Link
                    to={{
                      pathname: '/people',
                      // search: `${getSearchWith(searchParams, paramsToUpdate)}`,
                      search: handleLink(currLink, isSorted, isUp, isDown),
                    }}
                  >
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
