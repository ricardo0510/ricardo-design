import classNames from 'classnames';
import React, { useEffect, useMemo, useRef, useState, type FC } from 'react';
import { classPrefix } from '../../config/const';
import './index.scss';
import { SelectOption, SelectProps } from './type';

const getOptionLabel = (
  options: SelectOption[],
  value: SelectOption['value'],
) => {
  const matched = options.find((opt) => opt.value === value);
  return matched ? matched.label : undefined;
};

const Select: FC<SelectProps> = (props) => {
  const {
    options,
    value,
    defaultValue,
    placeholder = '请选择',
    disabled = false,
    className = '',
    onChange,
    style,
  } = props;

  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<
    SelectOption['value'] | undefined
  >(defaultValue);
  const selectedValue = isControlled ? value : internalValue;

  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const baseClass = classPrefix ? `${classPrefix}-select` : 'select';
  const classes = classNames(baseClass, className, {
    [`${baseClass}-open`]: isOpen,
    [`${baseClass}-disabled`]: disabled,
    [`${baseClass}-placeholder`]: !selectedValue,
  });

  const selectedLabel = useMemo(
    () =>
      selectedValue !== undefined
        ? getOptionLabel(options, selectedValue)
        : undefined,
    [options, selectedValue],
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (!containerRef.current) return;
      if (!containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleToggleOpen = () => {
    if (disabled) return;
    setIsOpen((prev) => !prev);
  };

  const handleSelect = (
    nextValue: SelectOption['value'],
    optionDisabled?: boolean,
  ) => {
    if (disabled || optionDisabled) return;
    if (!isControlled) setInternalValue(nextValue);
    onChange?.(nextValue);
    setIsOpen(false);
  };

  return (
    <div className={classes} style={style} ref={containerRef}>
      <div className={`${baseClass}-control`} onClick={handleToggleOpen}>
        <div className={`${baseClass}-value`}>
          {selectedLabel ?? (
            <span className={`${baseClass}-placeholder-text`}>
              {placeholder}
            </span>
          )}
        </div>
        <span className={`${baseClass}-arrow`}></span>
      </div>
      {isOpen && (
        <div className={`${baseClass}-dropdown`}>
          {options.map((opt) => {
            const isSelected = selectedValue === opt.value;
            const optionCls = classNames(`${baseClass}-option`, {
              [`${baseClass}-option-selected`]: isSelected,
              [`${baseClass}-option-disabled`]: opt.disabled,
            });
            return (
              <div
                key={String(opt.value)}
                className={optionCls}
                onClick={() => handleSelect(opt.value, opt.disabled)}
              >
                {opt.label}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Select;
