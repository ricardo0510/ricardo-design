import classNames from 'classnames';
import React, { useMemo, useState, type FC } from 'react';
import { classPrefix } from '../../config/const';
import './index.scss';
import type { RadioOption, RadioProps } from './type.ts';

const getOptionLabel = (
  options: RadioOption[],
  value: RadioOption['value'] | undefined,
) => options.find((opt) => opt.value === value)?.label;

const Radio: FC<RadioProps> = (props) => {
  const {
    options,
    value,
    defaultValue,
    disabled = false,
    className = '',
    style,
    direction = 'horizontal',
    onChange,
  } = props;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<
    RadioOption['value'] | undefined
  >(defaultValue);
  const selectedValue = isControlled ? value : internalValue;

  const baseClass = classPrefix ? `${classPrefix}-radio` : 'radio';
  const classes = classNames(
    baseClass,
    className,
    `${baseClass}-${direction}`,
    {
      [`${baseClass}-disabled`]: disabled,
    },
  );

  const selectedLabel = useMemo(
    () => getOptionLabel(options, selectedValue),
    [options, selectedValue],
  );

  const handleSelect = (
    nextValue: RadioOption['value'],
    optionDisabled?: boolean,
  ) => {
    if (disabled || optionDisabled) return;
    if (!isControlled) setInternalValue(nextValue);
    if (nextValue !== selectedValue) onChange?.(nextValue);
  };

  return (
    <div
      className={classes}
      style={style}
      role="radiogroup"
      aria-label="radio-group"
    >
      {options.map((opt: RadioOption) => {
        const isChecked = selectedValue === opt.value;
        const optionCls = classNames(`${baseClass}-item`, {
          [`${baseClass}-item-checked`]: isChecked,
          [`${baseClass}-item-disabled`]: opt.disabled,
        });
        return (
          <div
            key={String(opt.value)}
            className={optionCls}
            role="radio"
            aria-checked={isChecked}
            aria-disabled={opt.disabled}
            tabIndex={0}
            onClick={() => handleSelect(opt.value, opt.disabled)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleSelect(opt.value, opt.disabled);
              }
            }}
          >
            <span className={`${baseClass}-icon`} />
            <span className={`${baseClass}-label`}>{opt.label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default Radio;
