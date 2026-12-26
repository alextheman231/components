import type { JSX } from "react";

import type { QueryBoundaryErrorProps } from "src/QueryBoundary/QueryBoundaryError";
import type { QueryBoundaryProviderProps } from "src/QueryBoundary/QueryBoundaryProvider";

import QueryBoundaryError from "src/QueryBoundary/QueryBoundaryError";
import QueryBoundaryProvider from "src/QueryBoundary/QueryBoundaryProvider";

export interface QueryBase<DataType> {
  /** The current loading status (true if loading, false if not) */
  isLoading?: boolean;
  /** The error given if the response gave an error. */
  error?: unknown;
  /** The data being loaded. */
  data: DataType;
}

export interface CreateBaseQueryBoundaryParameters<DataType> {
  query: QueryBase<DataType>;
}

export interface DefaultQueryBoundaryComponentsBase<DataType> {
  /** Provides the context for the query boundary.*/
  Context: (props: QueryBoundaryProviderProps<DataType>) => JSX.Element;
  /** The component responsible for showing any errors provided by the boundary creator. */
  Error: (props: QueryBoundaryErrorProps) => JSX.Element;
}

/** A creator function to create the base system of QueryBoundary components with the data fully typed throughout. */
function createBaseQueryBoundary<DataType>(): DefaultQueryBoundaryComponentsBase<DataType> {
  return {
    Context: (props) => {
      return <QueryBoundaryProvider {...props} />;
    },
    Error: (props) => {
      return <QueryBoundaryError {...props} />;
    },
  };
}

export default createBaseQueryBoundary;
