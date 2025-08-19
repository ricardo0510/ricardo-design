import classNames from 'classnames';
import React, { InputHTMLAttributes } from 'react';
import { classPrefix } from '../../config/const';
import './index.scss';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  placeholder?: string;
  className?: string;
}

const Input: React.FC<InputProps> = (props) => {
  const { label, error, placeholder, className, ...rest } = props;
  const baseClass = `${classPrefix}-input`;
  const classes = classNames(baseClass, className, {
    [`${baseClass}-error`]: error,
    [`${baseClass}-has-label`]: label,
    [`${baseClass}-has-placeholder`]: placeholder,
  });
  return <input className={classes} {...rest} />;
};

export default Input;
