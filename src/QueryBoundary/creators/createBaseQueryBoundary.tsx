import type { JSX } from "react";

import type { QueryBoundaryFallbackProps } from "src/QueryBoundary/deprecated/QueryBoundaryFallback";
import type { QueryBoundaryNullableProps } from "src/QueryBoundary/deprecated/QueryBoundaryNullable";
import type { QueryBoundaryErrorProps } from "src/QueryBoundary/QueryBoundaryError";
import type { QueryBoundaryProviderProps } from "src/QueryBoundary/QueryBoundaryProvider";

import QueryBoundaryFallback from "src/QueryBoundary/deprecated/QueryBoundaryFallback";
import QueryBoundaryNullable from "src/QueryBoundary/deprecated/QueryBoundaryNullable";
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
  /**
   * The component responsible for handling both errors and nullable data from the boundary creator.
   *
   * @deprecated Please use `QueryBoundaryError` and/or the `undefinedFallback`, `nullFallback`, and `nullableFallback` props on the `QueryBoundaryData`, `QueryBoundaryDataMap`, and `QueryBoundaryValue` components instead.
   */
  Fallback: (props: QueryBoundaryFallbackProps) => JSX.Element;
  /**
   * The component responsible for handling cases when the data provided by the boundary creator may be missing.
   *
   * @deprecated Please use the `undefinedFallback`, `nullFallback`, and `nullableFallback` props on the `QueryBoundaryData`, `QueryBoundaryDataMap`, and `QueryBoundaryValue` components instead.
   */
  Nullable: (props: QueryBoundaryNullableProps) => JSX.Element;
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
    Fallback: ({ undefinedFallback, nullFallback, nullableFallback, ...props }) => {
      if (nullableFallback !== undefined) {
        return <QueryBoundaryFallback {...props} nullableFallback={nullableFallback} />;
      }
      if (undefinedFallback !== undefined || nullFallback !== undefined) {
        return (
          <QueryBoundaryFallback
            {...props}
            undefinedFallback={undefinedFallback}
            nullFallback={nullFallback}
          />
        );
      }
      return <QueryBoundaryFallback {...props} />;
    },
    Nullable: ({ undefinedFallback, nullFallback, nullableFallback, ...props }) => {
      if (nullableFallback !== undefined) {
        return <QueryBoundaryNullable {...props} nullableFallback={nullableFallback} />;
      }
      if (undefinedFallback !== undefined || nullFallback !== undefined) {
        return (
          <QueryBoundaryNullable
            {...props}
            undefinedFallback={undefinedFallback}
            nullFallback={nullFallback}
          />
        );
      }
      return <QueryBoundaryNullable {...props} />;
    },
  };
}

export default createBaseQueryBoundary;
