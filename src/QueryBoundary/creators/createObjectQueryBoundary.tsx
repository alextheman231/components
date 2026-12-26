import type { JSX } from "react";

import type { QueryBase } from "src/QueryBoundary/creators/createBaseQueryBoundary";
import type { DefaultQueryBoundaryItemComponents } from "src/QueryBoundary/creators/createItemQueryBoundary";
import type { QueryBoundaryValueProps } from "src/QueryBoundary/QueryBoundaryValue";

import createItemQueryBoundary from "src/QueryBoundary/creators/createItemQueryBoundary";
import QueryBoundaryValue from "src/QueryBoundary/QueryBoundaryValue";

export interface QueryObject<DataType extends object = Record<PropertyKey, unknown>> extends Omit<
  QueryBase<DataType>,
  "data"
> {
  /** The data being loaded. */
  data: DataType | null | undefined;
}

export interface CreateObjectQueryBoundaryParameters<
  DataType extends object = Record<PropertyKey, unknown>,
> {
  query: QueryObject<DataType>;
}

export interface DefaultQueryBoundaryObjectComponents<
  DataType extends object = Record<PropertyKey, unknown>,
> extends DefaultQueryBoundaryItemComponents<DataType> {
  /**
   * The component responsible for handling values from the data object provided in `createObjectQueryBoundary`.
   *
   * It will extract the value associated with the key specified by `propertyName`, formatting it according to the `valueFormatter` if provided.
   *
   * @template DataType - The type of data being loaded.
   *
   * @throws {DataError} If the data provided by `createObjectQueryBoundary` is not an object, and the `strictlyRequireObject` prop is `true` (it is by default).
   */
  Value: <Key extends keyof DataType>(props: QueryBoundaryValueProps<DataType, Key>) => JSX.Element;
}

/** A creator function to create the system of QueryBoundary components with the data treated as an object of data items, fully typed throughout. */
function createObjectQueryBoundary<
  DataType extends object = Record<PropertyKey, unknown>,
>(): DefaultQueryBoundaryObjectComponents<DataType> {
  const baseComponents = createItemQueryBoundary<DataType>();

  return {
    ...baseComponents,
    Value: ({
      valueFormatter,
      children,
      undefinedFallback,
      nullFallback,
      nullableFallback,
      ...props
    }) => {
      if (valueFormatter !== undefined) {
        if (nullableFallback !== undefined) {
          return (
            <QueryBoundaryValue
              valueFormatter={valueFormatter}
              nullableFallback={nullableFallback}
              {...props}
            />
          );
        }
        if (undefinedFallback !== undefined || nullFallback !== undefined) {
          return (
            <QueryBoundaryValue
              valueFormatter={valueFormatter}
              undefinedFallback={undefinedFallback}
              nullFallback={nullFallback}
              {...props}
            />
          );
        }
        return <QueryBoundaryValue valueFormatter={valueFormatter} {...props} />;
      }

      if (children !== undefined) {
        if (nullableFallback !== undefined) {
          return (
            <QueryBoundaryValue nullableFallback={nullableFallback} {...props}>
              {children}
            </QueryBoundaryValue>
          );
        }
        if (undefinedFallback !== undefined || nullFallback !== undefined) {
          return (
            <QueryBoundaryValue
              undefinedFallback={undefinedFallback}
              nullFallback={nullFallback}
              {...props}
            >
              {children}
            </QueryBoundaryValue>
          );
        }
        return <QueryBoundaryValue {...props}>{children}</QueryBoundaryValue>;
      }
      if (nullableFallback !== undefined) {
        return <QueryBoundaryValue nullableFallback={nullableFallback} {...props} />;
      }
      if (undefinedFallback !== undefined || nullFallback !== undefined) {
        return (
          <QueryBoundaryValue
            undefinedFallback={undefinedFallback}
            nullFallback={nullFallback}
            {...props}
          />
        );
      }
      return <QueryBoundaryValue {...props} />;
    },
  };
}

export default createObjectQueryBoundary;
