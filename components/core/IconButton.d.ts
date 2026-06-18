import * as React from "react";

export interface IconButtonProps {
  children?: React.ReactNode;
  /** @default "brand" */
  color?: "brand" | "sun" | "coral" | "grass" | "grape" | "neutral";
  /** @default "soft" */
  variant?: "solid" | "soft" | "ghost";
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  /** Accessible label (also the tooltip). */
  label?: string;
  disabled?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  style?: React.CSSProperties;
}

/** Round icon-only button; pass a Lucide/SVG icon as children. */
export function IconButton(props: IconButtonProps): JSX.Element;
