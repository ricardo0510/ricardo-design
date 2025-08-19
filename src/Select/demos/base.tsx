import React, { useState } from 'react';
import { Select, Space } from 'ricardo-design';

const options = [
  { label: '苹果', value: 'apple' },
  { label: '香蕉', value: 'banana' },
  { label: '葡萄', value: 'grape' },
  { label: '禁用选项', value: 'disabled', disabled: true },
];

export default () => {
  const [value, setValue] = useState<string | undefined>('banana');
  return (
    <Space>
      <Select options={options} value={value} onChange={setValue} />
      <Select options={options} placeholder="请选择水果" />
      <Select options={options} disabled />
    </Space>
  );
};
