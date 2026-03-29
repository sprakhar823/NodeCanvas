// inputNode.js

import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';
import { Download } from 'lucide-react';

export const InputNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Input"
      icon={<Download size={12} />}
      color="var(--accent-blue)"
      handles={[
        { type: 'source', position: Position.Right, id: `${id}-value` },
      ]}
      fields={[
        {
          name: 'inputName',
          type: 'text',
          label: 'Name',
          defaultValue: id.replace('customInput-', 'input_'),
        },
        {
          name: 'inputType',
          type: 'select',
          label: 'Type',
          defaultValue: 'Text',
          options: [
            { value: 'Text', label: 'Text' },
            { value: 'File', label: 'File' },
          ],
        },
      ]}
    />
  );
};
