import * as React from "react";

export interface BadgeProps {
  children?: React.ReactNode;
  /** @default "sky" */
  color?: "sun" | "tangerine" | "coral" | "bubblegum" | "grape" | "sky" | "mint" | "grass";
  /** Filled instead of soft tint. @default false */
  solid?: boolean;
  iconLeft?: React.ReactNode;
  style?: React.CSSProperties;
}

/** Pill label/chip for categories, ages, and status. */
export function Badge(props: BadgeProps): JSX.Element;
