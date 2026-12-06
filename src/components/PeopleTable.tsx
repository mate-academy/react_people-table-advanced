import classNames from 'classnames';
import { Person, SortField } from '../types';
import { PersonLink } from './PersonLink';
import { SortLink } from './SortLink';

type Props = {
  people: Person[];
  selectedSlug?: string;
};

const SORT_COLUMNS = [
  { title: 'Name', field: SortField.Name },
  { title: 'Sex', field: SortField.Sex },
  { title: 'Born', field: SortField.Born },
  { title: 'Died', field: SortField.Died },
];

const NO_PARENT = '-';

const renderParent = (name: string | null, parent?: Person) => {
  if (parent) {
    return <PersonLink person={parent} />;
  }

  return name || NO_PARENT;
};

export const PeopleTable: React.FC<Props> = ({ people, selectedSlug }) => {
  return (
    <table
      data-cy="peopleTable"
      className="table is-striped is-hoverable is-narrow is-fullwidth"
    >
      <thead>
        <tr>
          {SORT_COLUMNS.map(({ title, field }) => (
            <th key={field}>
              <span className="is-flex is-flex-wrap-nowrap">
                {title}
                <SortLink field={field} />
              </span>
            </th>
          ))}

          <th>Mother</th>
          <th>Father</th>
        </tr>
      </thead>

      <tbody>
        {people.map(person => (
          <tr
            data-cy="person"
            key={person.slug}
            className={classNames({
              'has-background-warning': person.slug === selectedSlug,
            })}
          >
            <td>
              <PersonLink person={person} />
            </td>
            <td>{person.sex}</td>
            <td>{person.born}</td>
            <td>{person.died}</td>
            <td>{renderParent(person.motherName, person.mother)}</td>
            <td>{renderParent(person.fatherName, person.father)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
