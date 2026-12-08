import classNames from 'classnames';
import { Link, useSearchParams } from 'react-router-dom';
import { Person } from '../types';

type Props = {
  person: Person;
  allPeople: Person[];
};

export const PersonLink: React.FC<Props> = ({ person, allPeople }) => {
  const [searchParams] = useSearchParams();
  const isPersonInList = allPeople.some(p => p.name === person.name);
  const className = classNames({ 'has-text-danger': person.sex === 'f' });

  return isPersonInList ? (
    <Link
      to={{
        pathname: `/people/${person.slug}`,
        search: searchParams.toString(),
      }}
      className={className}
      data-cy="personLink"
    >
      {person.name}
    </Link>
  ) : (
    <span className={className}>{person.name}</span>
  );
};
