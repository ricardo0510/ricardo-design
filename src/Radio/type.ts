import type React from 'react';

export interface RadioOption {
  label: React.ReactNode;
  value: string | number | boolean;
  disabled?: boolean;
}

export interface RadioProps {
  options: RadioOption[];
  value?: RadioOption['value'];
  defaultValue?: RadioOption['value'];
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  direction?: 'horizontal' | 'vertical';
  onChange?: (value: RadioOption['value']) => void;
}
