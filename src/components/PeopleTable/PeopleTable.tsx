import React, { useState } from 'react';

import { PeopleTableBody } from './PeopleTableBody';
import { Person } from '../../types';
import { PeopleTableHeader } from './PeopleTableHeader';

type Props = {
  people: Person[];
  isLoading: true | false;
};

export const PeopleTable: React.FC<Props> = ({ people, isLoading }) => {
  const [isMatchFilter, setIsMatchFilter] = useState(false);

  const handleMatchFilter = (value: boolean) => {
    setIsMatchFilter(value);
  };

  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable is-narrow is-fullwidth"
    >
      {!isLoading && (
        <>
          {isMatchFilter && (
            <p>There are no people matching the current search criteria</p>
          )}
          {!isMatchFilter && <PeopleTableHeader />}

          <PeopleTableBody
            people={people}
            handleMatchFilter={handleMatchFilter}
          />
        </>
      )}
    </table>
  );
};
