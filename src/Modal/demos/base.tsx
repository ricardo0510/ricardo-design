import React, { useState } from 'react';
import { Button, Modal, Space } from 'ricardo-design';

export default () => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openDrag, setOpenDrag] = useState(false);
  const [openFull, setOpenFull] = useState(false);

  return (
    <Space>
      <Button type="primary" onClick={() => setOpen(true)}>
        打开弹窗
      </Button>
      <Button onClick={() => setOpenDrag(true)}>可拖拽</Button>
      <Button onClick={() => setOpenFull(true)}>全屏</Button>

      <Modal
        visible={open}
        title="标题"
        confirmLoading={loading}
        onCancel={() => setOpen(false)}
        onOk={() => {
          setLoading(true);
          setTimeout(() => {
            setLoading(false);
            setOpen(false);
          }, 1000);
        }}
      >
        弹窗内容
      </Modal>

      <Modal
        visible={openDrag}
        title="拖拽弹窗"
        draggable
        onCancel={() => setOpenDrag(false)}
        onOk={() => setOpenDrag(false)}
      >
        拖拽头部即可移动弹窗
      </Modal>

      <Modal
        visible={openFull}
        title="全屏弹窗"
        fullScreen
        onCancel={() => setOpenFull(false)}
        onOk={() => setOpenFull(false)}
      >
        这是全屏弹窗内容
      </Modal>
    </Space>
  );
};
