import type { ReactNode } from "react";

import type { QueryBoundaryDataMapProps } from "src/QueryBoundary/QueryBoundaryDataMap";
import type { QueryBoundaryErrorProps } from "src/QueryBoundary/QueryBoundaryError";

import createListQueryBoundary from "src/QueryBoundary/creators/createListQueryBoundary";

export type QueryBoundaryListWrapperProps<ItemType> = Omit<QueryBoundaryErrorProps, "children"> & {
  errorFallback?: ReactNode | ((error: unknown) => ReactNode);
} & QueryBoundaryDataMapProps<ItemType> & {
    data: Array<ItemType>;
    isLoading: boolean;
    error: unknown;
  };

const QueryBoundary = createListQueryBoundary<any>();

/**
 * An in-line component that handles an array of data provided by `QueryBoundaryProvider`.
 *
 * This may be used over `createListQueryBoundary` if you don't require as much control over the placement of the error message and data display.
 *
 * @template DataType - The type of data being loaded.
 */
function QueryBoundaryListWrapper<ItemType>({
  logError,
  errorFallback,
  isLoading,
  error,
  data,
  ...queryBoundaryDataMapProps
}: QueryBoundaryListWrapperProps<ItemType>) {
  return (
    <QueryBoundary.Context data={data} isLoading={isLoading} error={error}>
      <QueryBoundary.Error logError={logError}>{errorFallback}</QueryBoundary.Error>
      <QueryBoundary.DataMap {...queryBoundaryDataMapProps} />
    </QueryBoundary.Context>
  );
}

export default QueryBoundaryListWrapper;
