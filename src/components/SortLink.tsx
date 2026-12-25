import classNames from 'classnames';
import { useSearchParams } from 'react-router-dom';
import { SearchLink } from './SearchLink';

type Props = {
  field: string;
};

export const SortLink = ({ field }: Props) => {
  const [searchParams] = useSearchParams();
  const isSorted = searchParams.get('sort') === field;
  const isReversed = isSorted && searchParams.get('order') === 'desc';

  const getNextParams = () => {
    if (!isSorted) {
      return { sort: field, order: null };
    }

    return isReversed
      ? { sort: null, order: null }
      : { sort: field, order: 'desc' };
  };

  return (
    <SearchLink params={getNextParams()} aria-label={`Sort by ${field}`}>
      <span className="icon">
        <i
          className={classNames('fas', {
            'fa-sort': !isSorted,
            'fa-sort-up': isSorted && !isReversed,
            'fa-sort-down': isReversed,
          })}
        />
      </span>
    </SearchLink>
  );
};
