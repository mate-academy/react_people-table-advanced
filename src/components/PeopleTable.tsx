import cn from 'classnames';
import type { Person } from '../types';
import { PersonLink } from './PersonLink';
import { useParams } from 'react-router-dom';

type Props = {
  people: Person[] | undefined;
};

export function PeopleTable({ people }: Props) {
  const { slug } = useParams();

  return (
    <>
      <div className="block">
        <div className="box table-container">
          <table
            data-cy="peopleTable"
            className="table is-striped is-hoverable is-narrow is-fullwidth"
          >
            <thead>
              <tr>
                <th>Name</th>
                <th>Sex</th>
                <th>Born</th>
                <th>Died</th>
                <th>Mother</th>
                <th>Father</th>
              </tr>
            </thead>

            <tbody>
              {people?.map(person => {
                const mother = people.find(
                  familyMember => familyMember.name === person.motherName,
                );

                const father = people.find(
                  familyMember => familyMember.name === person.fatherName,
                );

                return (
                  <tr
                    data-cy="person"
                    key={person.slug}
                    className={cn({
                      'has-background-warning': slug === person.slug,
                    })}
                  >
                    <td>
                      <PersonLink person={person} />
                    </td>

                    <td>{person.sex}</td>
                    <td>{person.born}</td>
                    <td>{person.died}</td>
                    <td>
                      {!person.motherName ? (
                        '-'
                      ) : mother ? (
                        <PersonLink person={mother} />
                      ) : (
                        person.motherName
                      )}
                    </td>
                    <td>
                      {!person.fatherName ? (
                        '-'
                      ) : father ? (
                        <PersonLink person={father} />
                      ) : (
                        person.fatherName
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
