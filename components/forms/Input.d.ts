import * as React from "react";

export interface InputProps {
  label?: string;
  id?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  helper?: string;
  /** Error message; turns border + helper red. */
  error?: string;
  required?: boolean;
  disabled?: boolean;
  style?: React.CSSProperties;
}

/** Labeled text field with helper/error text and a sky focus ring. */
export function Input(props: InputProps): JSX.Element;
