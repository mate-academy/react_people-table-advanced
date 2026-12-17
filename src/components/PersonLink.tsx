import cn from 'classnames';
import type { Person } from '../types';
import { Link } from 'react-router-dom';

type Props = {
  person: Person;
};

export function PersonLink({ person }: Props) {
  return (
    <>
      <Link
        to={`/people/${person.slug}`}
        className={cn({ 'has-text-danger': person.sex === 'f' })}
      >
        {person.name}
      </Link>
    </>
  );
}
