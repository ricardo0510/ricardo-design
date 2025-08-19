import classNames from 'classnames';
import React, { useEffect, useRef, useState, type FC } from 'react';
import { createPortal } from 'react-dom';
import { classPrefix } from '../../config/const';
import './index.scss';
import type { ModalProps } from './type.ts';

const Modal: FC<ModalProps> = (props) => {
  const {
    visible,
    title,
    children,
    onOk,
    onCancel,
    okText = '确定',
    cancelText = '取消',
    maskClosable = true,
    closable = true,
    confirmLoading = false,
    width = 520,
    className = '',
    style,
    footer,
    zIndex = 1000,
    draggable = false,
    fullScreen = false,
    animated = true,
    getContainer,
  } = props;

  const baseClass = classPrefix ? `${classPrefix}-modal` : 'modal';
  const classes = classNames(baseClass, className, {
    [`${baseClass}-hidden`]: !visible,
    [`${baseClass}-fullscreen`]: fullScreen,
  });

  useEffect(() => {
    if (!visible) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel?.();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [visible, onCancel]);

  const handleMaskClick = () => {
    if (!maskClosable) return;
    onCancel?.();
  };

  const renderFooter = () => {
    if (footer === null) return null;
    if (footer !== undefined)
      return <div className={`${baseClass}-footer`}>{footer}</div>;
    return (
      <div className={`${baseClass}-footer`}>
        <button
          className={`${baseClass}-btn ${baseClass}-btn-default`}
          onClick={onCancel}
        >
          {cancelText}
        </button>
        <button
          className={classNames(
            `${baseClass}-btn`,
            `${baseClass}-btn-primary`,
            {
              [`${baseClass}-btn-loading`]: confirmLoading,
            },
          )}
          onClick={onOk}
          disabled={confirmLoading}
        >
          {confirmLoading ? (
            <span className={`${baseClass}-spinner`}></span>
          ) : null}
          {okText}
        </button>
      </div>
    );
  };

  // drag state
  const contentRef = useRef<HTMLDivElement | null>(null);
  const [dragState, setDragState] = useState<{
    dragging: boolean;
    startX: number;
    startY: number;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  useEffect(() => {
    if (!draggable || !visible) return;
    const handleMove = (e: MouseEvent) => {
      if (!dragState || !contentRef.current) return;
      const deltaX = e.clientX - dragState.startX;
      const deltaY = e.clientY - dragState.startY;
      const nextX = dragState.offsetX + deltaX;
      const nextY = dragState.offsetY + deltaY;
      contentRef.current.style.transform = `translate(${nextX}px, ${nextY}px)`;
    };
    const handleUp = () => {
      if (!dragState || !contentRef.current) return;
      const matrix = contentRef.current.style.transform.match(
        /translate\(([-0-9.]+)px,\s*([-0-9.]+)px\)/,
      );
      const nextX = matrix ? parseFloat(matrix[1]) : 0;
      const nextY = matrix ? parseFloat(matrix[2]) : 0;
      setDragState({
        dragging: false,
        startX: 0,
        startY: 0,
        offsetX: nextX,
        offsetY: nextY,
      });
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseup', handleUp);
    };
    if (dragState?.dragging) {
      document.addEventListener('mousemove', handleMove);
      document.addEventListener('mouseup', handleUp);
    }
    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseup', handleUp);
    };
  }, [dragState, draggable, visible]);

  const onHeaderMouseDown = (e: React.MouseEvent) => {
    if (!draggable || !contentRef.current) return;
    setDragState({
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      offsetX: 0,
      offsetY: 0,
    });
    e.preventDefault();
  };

  if (!visible) return null;

  const contentStyle: React.CSSProperties = fullScreen
    ? { width: '100%', height: '100%', borderRadius: 0 }
    : { width };

  const modalNode = (
    <div
      className={classes}
      style={{ zIndex, ...style }}
      role="dialog"
      aria-modal="true"
    >
      <div className={`${baseClass}-mask`} onClick={handleMaskClick} />
      <div className={`${baseClass}-wrap`}>
        <div
          ref={contentRef}
          className={classNames(`${baseClass}-content`, {
            [`${baseClass}-animated`]: animated,
          })}
          style={contentStyle}
        >
          {(title !== undefined || closable) && (
            <div
              className={`${baseClass}-header`}
              onMouseDown={onHeaderMouseDown}
            >
              <div className={`${baseClass}-title`}>{title}</div>
              {closable && (
                <button
                  className={`${baseClass}-close`}
                  aria-label="Close"
                  onClick={onCancel}
                >
                  ×
                </button>
              )}
            </div>
          )}
          <div className={`${baseClass}-body`}>{children}</div>
          {renderFooter()}
        </div>
      </div>
    </div>
  );

  if (getContainer === false) return modalNode;
  const containerEl =
    typeof getContainer === 'function' ? getContainer() : getContainer;
  return containerEl
    ? createPortal(modalNode, containerEl)
    : createPortal(modalNode, document.body);
};

export default Modal;
