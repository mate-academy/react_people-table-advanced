import classNames from 'classnames';
import { useSearchParams } from 'react-router-dom';
import { SearchLink } from './SearchLink';
import { SearchParams } from '../utils/searchHelper';
import { SortField } from '../types';

type Props = {
  field: SortField;
};

export const SortLink: React.FC<Props> = ({ field }) => {
  const [searchParams] = useSearchParams();
  const sort = searchParams.get('sort');
  const order = searchParams.get('order');

  const isSortedByField = sort === field;
  const isDesc = isSortedByField && order === 'desc';

  const getNextParams = (): SearchParams => {
    if (!isSortedByField) {
      return { sort: field, order: null };
    }

    if (!isDesc) {
      return { order: 'desc' };
    }

    return { sort: null, order: null };
  };

  return (
    <SearchLink params={getNextParams()} aria-label={`Sort by ${field}`}>
      <span className="icon">
        <i
          className={classNames('fas', {
            'fa-sort': !isSortedByField,
            'fa-sort-up': isSortedByField && !isDesc,
            'fa-sort-down': isDesc,
          })}
        />
      </span>
    </SearchLink>
  );
};
