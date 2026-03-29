// conditionNode.js — Branching node with 1 input and 2 outputs (true/false)

import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';
import { GitBranch } from 'lucide-react';

export const ConditionNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Condition"
      icon={<GitBranch size={12} />}
      color="var(--accent-pink)"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-input` },
        { type: 'source', position: Position.Right, id: `${id}-true`, label: 'true' },
        { type: 'source', position: Position.Right, id: `${id}-false`, label: 'false' },
      ]}
      fields={[
        {
          name: 'expression',
          type: 'text',
          label: 'Expression',
          defaultValue: 'value > 0',
        },
      ]}
    />
  );
};
