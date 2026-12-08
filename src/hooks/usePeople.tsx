import React from 'react';
import { getPeople } from '../api';
import { Person } from '../types';
import { ErrorMessage } from '../types/ErrorMessage';

export const usePeople = () => {
  const [people, setPeople] = React.useState<Person[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [errorMessage, setError] = React.useState(ErrorMessage.RESET);

  React.useEffect(() => {
    setLoading(true);
    setError(ErrorMessage.RESET);

    getPeople()
      .then(ppl => {
        setPeople(ppl);
        setLoading(false);
      })
      .catch(() => {
        setError(ErrorMessage.FETCH_PEOPLE_FAILED);
        setLoading(false);
      });
  }, []);

  return {
    people,
    loading,
    errorMessage,
  };
};
