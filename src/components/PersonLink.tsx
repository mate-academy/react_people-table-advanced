import cn from 'classnames';
import type { Person } from '../types';
import { Link, useLocation } from 'react-router-dom';
type Props = {
  person: Person;
};

export function PersonLink({ person }: Props) {
  const { search } = useLocation();

  return (
    <>
      <Link
        to={{
          pathname: `/people/${person.slug}`,
          search: search,
        }}
        className={cn({ 'has-text-danger': person.sex === 'f' })}
      >
        {person.name}
      </Link>
    </>
  );
}
