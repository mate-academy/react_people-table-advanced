import { Link, useLocation } from 'react-router-dom';
import { Person } from '../types/Person';

type Props = {
  person?: Person;
  name?: string | null;
};

export const PersonLink = ({ person, name }: Props) => {
  const location = useLocation();

  const personName = person?.name || name;

  if (!personName) {
    return <>-</>;
  }

  if (!person) {
    return <>{personName}</>;
  }

  return (
    <Link
      to={{
        pathname: `/people/${person.slug}`,
        search: location.search,
      }}
      className={person.sex === 'f' ? 'has-text-danger' : ''}
    >
      {personName}
    </Link>
  );
};
