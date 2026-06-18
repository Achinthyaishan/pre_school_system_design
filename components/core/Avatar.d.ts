import * as React from "react";

export interface AvatarProps {
  src?: string;
  /** Used for initials fallback + deterministic color. */
  name?: string;
  /** Pixel diameter. @default 48 */
  size?: number;
  /** Colored ring around the avatar. @default null */
  ring?: "sun" | "coral" | "grape" | "sky" | "mint" | "grass" | null;
  style?: React.CSSProperties;
}

/** Round avatar; initials-on-color fallback when no image. */
export function Avatar(props: AvatarProps): JSX.Element;
