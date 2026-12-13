"use client";

import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { useEffect, useState } from "react";
import { Moon, Sun, Rows3, Rows4 } from "lucide-react";
import { Icon } from "@/components/icon/Icon";

type Theme = "dark" | "light";
type Density = "comfortable" | "compact";

const item =
  "inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-sm px-2 text-caption text-fg-secondary transition-colors duration-fast ease-standard hover:text-fg data-[state=on]:bg-active data-[state=on]:text-fg";

export function ThemeControls() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [density, setDensity] = useState<Density>("comfortable");

  useEffect(() => {
    const d = document.documentElement.dataset;
    setTheme((d.theme as Theme) ?? "dark");
    setDensity((d.density as Density) ?? "comfortable");
  }, []);

  const applyTheme = (v: string) => {
    if (v !== "dark" && v !== "light") return;
    document.documentElement.dataset.theme = v;
    localStorage.setItem("cx-theme", v);
    setTheme(v);
  };
  const applyDensity = (v: string) => {
    if (v !== "comfortable" && v !== "compact") return;
    document.documentElement.dataset.density = v;
    localStorage.setItem("cx-density", v);
    setDensity(v);
  };

  return (
    <div className="grid gap-2">
      <ToggleGroup.Root
        type="single"
        value={theme}
        onValueChange={applyTheme}
        aria-label="Theme"
        className="flex rounded-md border border-line bg-inset p-0.5"
      >
        <ToggleGroup.Item value="dark" className={item}>
          <Icon icon={Moon} size="sm" /> Dark
        </ToggleGroup.Item>
        <ToggleGroup.Item value="light" className={item}>
          <Icon icon={Sun} size="sm" /> Light
        </ToggleGroup.Item>
      </ToggleGroup.Root>
      <ToggleGroup.Root
        type="single"
        value={density}
        onValueChange={applyDensity}
        aria-label="Density"
        className="flex rounded-md border border-line bg-inset p-0.5"
      >
        <ToggleGroup.Item value="comfortable" className={item}>
          <Icon icon={Rows3} size="sm" /> Comfortable
        </ToggleGroup.Item>
        <ToggleGroup.Item value="compact" className={item}>
          <Icon icon={Rows4} size="sm" /> Compact
        </ToggleGroup.Item>
      </ToggleGroup.Root>
    </div>
  );
}
