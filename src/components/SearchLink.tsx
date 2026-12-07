import { Link, LinkProps, useSearchParams } from 'react-router-dom';
import { getSearchWith, SearchParams } from '../utils/searchHelper';

/**
 * To replace the the standard `Link` we take all it props except for `to`
 * along with the custom `params` prop that we use for updating the search
 */
type Props = Omit<LinkProps, 'to'> & {
  params: SearchParams;
  to?: LinkProps['to'];
};

/**
 * SearchLink updates the given `params` in the search keeping the `pathname`
 * and the other existing search params (see `getSearchWith`)
 */
export const SearchLink: React.FC<Props> = ({
  children, // this is the content between the open and closing tags
  params, // the params to be updated in the `search`
  to,
  ...props // all usual Link props like `className`, `style` and `id`
}) => {
  const [searchParams] = useSearchParams();

  return (
    <Link
      to={
        typeof to === 'string'
          ? {
              pathname: to,
              search: getSearchWith(searchParams, params),
            }
          : typeof to === 'object'
            ? {
                ...to,
                search: getSearchWith(searchParams, params),
              }
            : {
                search: getSearchWith(searchParams, params),
              }
      }
      {...props} // copy all the other props
    >
      {children}
    </Link>
  );
};
