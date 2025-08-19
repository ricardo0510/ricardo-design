export interface SelectOption {
  label: React.ReactNode;
  value: string | number | boolean;
  disabled?: boolean;
}

export interface SelectProps {
  options: SelectOption[];
  value?: SelectOption['value'];
  defaultValue?: SelectOption['value'];
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onChange?: (value: SelectOption['value']) => void;
}
