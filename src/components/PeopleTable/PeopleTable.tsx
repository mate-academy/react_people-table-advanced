import React from 'react';

import { PeopleTableBody } from './PeopleTableBody';
import { Person } from '../../types';
import { PeopleTableHeader } from './PeopleTableHeader';

type Props = {
  people: Person[];
  isLoading: true | false;
};

export const PeopleTable: React.FC<Props> = ({ people, isLoading }) => {
  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable is-narrow is-fullwidth"
    >
      {!isLoading && (
        <>
          <PeopleTableHeader />
          <PeopleTableBody people={people} />
        </>
      )}
    </table>
  );
};
