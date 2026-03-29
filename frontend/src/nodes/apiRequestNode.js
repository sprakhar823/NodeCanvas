// apiRequestNode.js — HTTP request node with URL + method fields

import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';
import { Globe } from 'lucide-react';

export const ApiRequestNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="API Request"
      icon={<Globe size={12} />}
      color="var(--accent-cyan)"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-trigger`, label: 'trigger' },
        { type: 'source', position: Position.Right, id: `${id}-response`, label: 'response' },
      ]}
      fields={[
        {
          name: 'url',
          type: 'text',
          label: 'URL',
          defaultValue: 'https://api.example.com',
        },
        {
          name: 'method',
          type: 'select',
          label: 'Method',
          defaultValue: 'GET',
          options: [
            { value: 'GET', label: 'GET' },
            { value: 'POST', label: 'POST' },
            { value: 'PUT', label: 'PUT' },
            { value: 'DELETE', label: 'DELETE' },
          ],
        },
      ]}
    />
  );
};
