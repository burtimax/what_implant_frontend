import { useTheme as useNextTheme } from "next-themes";
import { Switch } from "@heroui/react";
import { IconMoon } from "@tabler/icons-react";
import { IconBrightnessUp } from "@tabler/icons-react";
export const ThemeSwitch = () => {
  const { setTheme, resolvedTheme } = useNextTheme();

  return (
    <Switch
      endContent={<IconMoon />}
      isSelected={resolvedTheme === "dark" ? true : false}
      startContent={<IconBrightnessUp />}
      onValueChange={(e) => setTheme(e ? "dark" : "light")}
    />
  );
};
