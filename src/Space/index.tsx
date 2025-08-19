import classNames from 'classnames';
import React from 'react';
import { classPrefix } from '../../config/const';
import './index.scss';

const Space: React.FC<SpaceProps> = (props) => {
  const {
    direction = 'horizontal',
    size = 'small',
    className = '',
    style,
    children,
  } = props;
  const baseClass = classPrefix ? `${classPrefix}-space` : 'space';
  const classes = classNames(
    baseClass,
    {
      [`${baseClass}-${direction}`]: direction,
      [`${baseClass}-size-${size}`]: size,
    },
    className,
  );
  return (
    <div className={classes}>
      {React.Children.map(children, (child, index) => (
        <div
          className={`space-item ${direction}`}
          style={{
            margin: Array.isArray(size) ? size[index] || 0 : size,
            ...style,
          }}
          key={index}
        >
          {child}
        </div>
      ))}
    </div>
  );
};

export default Space;
