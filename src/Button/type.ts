export type ButtonType = 'default' | 'primary' | 'dashed' | 'link' | 'text';

export interface ButtonProps {
  title?: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: ButtonType;
  children?: React.ReactNode;
  loading?: boolean;
}
