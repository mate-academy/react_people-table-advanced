import { useSearchParams } from 'react-router-dom';

export const NameFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('query') || '';

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value.trim()) {
      params.set('query', value);
    } else {
      params.delete('query');
    }

    setSearchParams(params);
  };

  return (
    <div className="field">
      <label className="label" htmlFor="nameFilter">
        Name
      </label>

      <div className="control">
        <input
          id="nameFilter"
          data-cy="nameFilter"
          className="input"
          type="text"
          placeholder="Search by name"
          value={query}
          onChange={event => handleChange(event.target.value)}
        />
      </div>
    </div>
  );
};
