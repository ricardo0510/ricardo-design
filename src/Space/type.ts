interface SpaceProps {
  direction?: 'horizontal' | 'vertical';
  size?: number | string | (number | string)[];
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}
