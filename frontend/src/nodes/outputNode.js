// outputNode.js

import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';
import { Upload } from 'lucide-react';

export const OutputNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Output"
      icon={<Upload size={12} />}
      color="var(--accent-green)"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-value` },
      ]}
      fields={[
        {
          name: 'outputName',
          type: 'text',
          label: 'Name',
          defaultValue: id.replace('customOutput-', 'output_'),
        },
        {
          name: 'outputType',
          type: 'select',
          label: 'Type',
          defaultValue: 'Text',
          options: [
            { value: 'Text', label: 'Text' },
            { value: 'Image', label: 'Image' },
          ],
        },
      ]}
    />
  );
};
