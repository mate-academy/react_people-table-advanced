import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import cn from 'classnames';

import { Person } from '../types';

type Props = {
  person: Person;
};

export const PersonLink: React.FC<Props> = ({ person }) => {
  const [searchParams] = useSearchParams();

  return (
    <Link
      className={cn({
        'has-text-danger': person.sex === 'f',
      })}
      to={{
        pathname: `/people/${person.slug}`,
        search: searchParams.toString(),
      }}
      relative="path"
    >
      {person.name}
    </Link>
  );
};
