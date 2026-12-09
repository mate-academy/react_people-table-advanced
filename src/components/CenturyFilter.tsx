import { useSearchParams } from 'react-router-dom';
import { Person } from '../types/Person';

type Props = {
  people: Person[];
};

export const CenturyFilter = ({ people }: Props) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const centuries = Array.from(
    new Set(people.map(person => Math.ceil(person.born / 100))),
  ).sort((a, b) => a - b);

  const selectedCenturies = searchParams.getAll('centuries');

  const isAllSelected = selectedCenturies.length === 0;

  const handleChange = (century: number) => {
    const params = new URLSearchParams(searchParams);

    const value = String(century);

    const updatedCenturies = selectedCenturies.includes(value)
      ? selectedCenturies.filter(item => item !== value)
      : [...selectedCenturies, value];

    params.delete('centuries');

    updatedCenturies.forEach(item => {
      params.append('centuries', item);
    });

    setSearchParams(params);
  };

  const handleAllChange = () => {
    const params = new URLSearchParams(searchParams);

    params.delete('centuries');

    setSearchParams(params);
  };

  return (
    <div className="field">
      <div className="label">Century</div>

      <div className="control">
        <label className="checkbox">
          <input
            type="checkbox"
            data-cy="century"
            checked={isAllSelected}
            onChange={handleAllChange}
          />{' '}
          All
        </label>

        {centuries.map(century => (
          <div key={century}>
            <label className="checkbox">
              <input
                type="checkbox"
                data-cy="century"
                value={century}
                checked={selectedCenturies.includes(String(century))}
                onChange={() => handleChange(century)}
              />{' '}
              {century}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};
