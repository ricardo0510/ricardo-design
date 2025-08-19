import type React from 'react';

export interface ModalProps {
  visible: boolean;
  title?: React.ReactNode;
  children?: React.ReactNode;
  onOk?: () => void;
  onCancel?: () => void;
  okText?: React.ReactNode;
  cancelText?: React.ReactNode;
  maskClosable?: boolean;
  closable?: boolean;
  confirmLoading?: boolean;
  width?: number | string;
  className?: string;
  style?: React.CSSProperties;
  footer?: React.ReactNode | null;
  zIndex?: number;
  draggable?: boolean;
  fullScreen?: boolean;
  /** 是否启用入场动画 */
  animated?: boolean;
  /** Portal 容器；返回 false 表示不使用 Portal（就地渲染） */
  getContainer?: HTMLElement | (() => HTMLElement) | false;
}
