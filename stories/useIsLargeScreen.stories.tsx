import type { Meta, StoryObj } from "@storybook/react-vite";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import Typography from "@mui/material/Typography";

import { useIsLargeScreen } from "src/root";
import { defaultThemeOptions } from "src/theme";

const meta: Meta = {
  title: "useIsLargeScreen",
};

export default meta;

type Story = StoryObj<typeof meta>;

const theme = createTheme(defaultThemeOptions);

function Consumer() {
  const isLargeScreen = useIsLargeScreen();

  return (
    <>
      <Typography id="large-screen-text">Size: {isLargeScreen ? "Large" : "Small"}</Typography>
    </>
  );
}
export const Main: Story = {
  render: () => {
    return (
      <ThemeProvider theme={theme}>
        <Consumer />
      </ThemeProvider>
    );
  },
};
