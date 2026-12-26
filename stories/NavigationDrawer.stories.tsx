import type { Meta, StoryObj } from "@storybook/react-vite";

import Button from "@mui/material/Button";
import { createTheme, ThemeProvider } from "@mui/material/styles";

import { Page } from "src/root";
import { MemoryRouter, NavigationDrawer } from "src/routing";
import { defaultThemeOptions } from "src/theme";
import ThemeToggle from "src/theme/ThemeToggle";

const meta: Meta<typeof NavigationDrawer> = {
  component: NavigationDrawer,
};

export default meta;
type Story = StoryObj<typeof meta>;

const theme = createTheme(defaultThemeOptions);
export const Main: Story = {
  parameters: {
    disableWrapper: true,
  },

  render: () => {
    return (
      <ThemeProvider theme={theme}>
        <MemoryRouter>
          <NavigationDrawer
            title="Navigation Drawer"
            headerElements={
              <>
                <ThemeToggle />
                <Button>Actions</Button>
              </>
            }
            navItems={[
              {
                category: "Main",
                options: [
                  {
                    label: "Homepage",
                    to: "/",
                  },
                ],
              },
            ]}
          >
            <Page title="Navigation Drawer">Page contents here</Page>
          </NavigationDrawer>
        </MemoryRouter>
      </ThemeProvider>
    );
  },
};
