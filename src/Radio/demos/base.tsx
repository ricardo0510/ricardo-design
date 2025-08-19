import React, { useState } from 'react';
import { Radio, Space } from 'ricardo-design';

const options = [
  { label: 'A', value: 'A' },
  { label: 'B', value: 'B' },
  { label: 'C', value: 'C', disabled: true },
];

export default () => {
  const [value, setValue] = useState('B');
  return (
    <Space>
      <Radio options={options} value={value} onChange={setValue} />
      <Radio options={options} direction="vertical" />
      <Radio options={options} disabled />
    </Space>
  );
};
