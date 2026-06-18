import * as React from "react";

export interface CardProps {
  children?: React.ReactNode;
  /** Brand color name → thick top accent bar. @default null */
  accent?: "sun" | "tangerine" | "coral" | "bubblegum" | "grape" | "sky" | "mint" | "grass" | null;
  /** @default "lg" */
  pad?: "none" | "sm" | "md" | "lg";
  /** Lift on hover. @default false */
  interactive?: boolean;
  style?: React.CSSProperties;
}

/**
 * Rounded white surface with a soft warm shadow; optional color accent bar.
 * @startingPoint section="Core" subtitle="Rounded card with optional accent bar" viewport="700x260"
 */
export function Card(props: CardProps): JSX.Element;
