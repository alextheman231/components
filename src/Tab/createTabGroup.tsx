import type { JSX } from "react";

import type { TabItemProps } from "src/Tab/TabItem";
import type { TabListProps } from "src/Tab/TabList";
import type { TabPanelProps } from "src/Tab/TabPanel";
import type { TabProviderProps } from "src/Tab/TabProvider";

import TabItem from "src/Tab/TabItem";
import TabList from "src/Tab/TabList";
import TabPanel from "src/Tab/TabPanel";
import TabProvider from "src/Tab/TabProvider";

export interface TabComponents<TabState extends string = string> {
  /**
   * Provides the context for the tab grouping.
   */
  Context: (props: TabProviderProps<TabState>) => JSX.Element;
  /** Takes the tabs provided as the children and renders them in a list. Should be used with the tab context. */
  List: (props: TabListProps) => JSX.Element;
  /**
   * Renders a tab to be used within the context.
   *
   * @template TabState The possible values for the tab.
   */
  Item: (props: TabItemProps<TabState>) => JSX.Element;
  /**
   * Displays the children if the current tab in the `Tab.Context` matches the value prop.
   *
   * @template TabState The possible values for the tab.
   */
  Panel: (props: TabPanelProps<TabState>) => JSX.Element;
}

/** A creator function to create the tab group with the tab state fully typed throughout. */
function createTabGroup<TabState extends string = string>(): TabComponents<TabState> {
  return {
    Context: (props) => {
      return <TabProvider {...props} />;
    },
    List: TabList,
    Item: TabItem,
    Panel: (props) => {
      return <TabPanel {...props} />;
    },
  };
}

export default createTabGroup;
