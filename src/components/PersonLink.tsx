import React from 'react';
import classNames from 'classnames';
import { Person } from '../types';
import { useLocation } from 'react-router-dom';

type Props = {
  person: Person;
  personPerens?: Person | null;
};

export const PersonLink: React.FC<Props> = ({ person, personPerens }) => {
  const targetPerson = personPerens ?? person;
  const { search } = useLocation();

  return (
    <a
      href={`#/people/${targetPerson.slug}${search}`}
      className={classNames({
        'has-text-danger': targetPerson.sex === 'f',
        ' ': targetPerson.sex === 'm',
      })}
    >
      {targetPerson.name}
    </a>
  );
};
