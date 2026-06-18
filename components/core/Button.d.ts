import * as React from "react";

export interface ButtonProps {
  children?: React.ReactNode;
  /** Visual treatment. @default "primary" */
  variant?: "primary" | "soft" | "outline" | "ghost";
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  /** Brand color the button draws from. @default "brand" */
  color?: "brand" | "sun" | "coral" | "grass" | "grape";
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  /** Stretch to container width. @default false */
  full?: boolean;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
}

/**
 * Chunky, pill-shaped action button — the primary CTA across Sprout.
 * @startingPoint section="Core" subtitle="Pill button in 4 variants × 5 brand colors" viewport="700x180"
 */
export function Button(props: ButtonProps): JSX.Element;
