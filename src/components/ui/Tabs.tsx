
"use client";

import { useId, useRef } from "react";
import type { KeyboardEvent } from "react";
import { Chip } from "./Chip";

type TabOption = {
  label: string;
  value: string;
};

type TabsProps = {
  options: TabOption[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  className?: string;
};

export function Tabs({
  options,
  value,
  onChange,
  label,
  className = "",
}: TabsProps) {
  const generatedId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    let nextIndex = currentIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (currentIndex + 1) % options.length;
        break;

      case "ArrowLeft":
        nextIndex =
          (currentIndex - 1 + options.length) % options.length;
        break;

      case "Home":
        nextIndex = 0;
        break;

      case "End":
        nextIndex = options.length - 1;
        break;

      default:
        return;
    }

    event.preventDefault();

    const nextOption = options[nextIndex];

    onChange(nextOption.value);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      role="tablist"
      aria-label={label}
      aria-orientation="horizontal"
      className={`barra-filtro ${className}`.trim()}
    >
      {options.map((option, index) => {
        const isActive = option.value === value;

        return (
          <Chip
            key={option.value}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            mode="tab"
            active={isActive}
            tabIndex={isActive ? 0 : -1}
            id={`${generatedId}-tab-${option.value}`}
            aria-controls={`${generatedId}-panel-${option.value}`}
            onClick={() => onChange(option.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
          >
            {option.label}
          </Chip>
        );
      })}
    </div>
  );
}
