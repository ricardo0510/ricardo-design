import classNames from 'classnames';
import React, { type FC } from 'react';
import { classPrefix } from '../../config/const';
import './index.scss';
import { ButtonProps } from './type';

const Button: FC<ButtonProps> = (props) => {
  const {
    title,
    onClick,
    disabled = false,
    className = '',
    type = 'default',
    children,
    loading = false,
  } = props;
  const baseClass = classPrefix ? `${classPrefix}-button` : 'button';
  const classes = classNames(baseClass, `${baseClass}-${type}`, className, {
    [`${baseClass}-loading`]: loading,
    [`${baseClass}-disabled`]: disabled || loading,
  });

  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={classes}
    >
      {loading ? <span className="spinner"></span> : title}
      {children}
    </button>
  );
};

export default Button;
