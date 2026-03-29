// mergerNode.js — Combines 3 inputs into 1 output (no fields)

import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';
import { Link } from 'lucide-react';

export const MergerNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Merger"
      icon={<Link size={12} />}
      color="var(--accent-indigo)"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-in1`, label: 'A' },
        { type: 'target', position: Position.Left, id: `${id}-in2`, label: 'B' },
        { type: 'target', position: Position.Left, id: `${id}-in3`, label: 'C' },
        { type: 'source', position: Position.Right, id: `${id}-output` },
      ]}
    >
      <span className="base-node__text">
        Combines multiple inputs into a single output.
      </span>
    </BaseNode>
  );
};
