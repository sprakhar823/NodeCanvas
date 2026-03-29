// llmNode.js

import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';
import { Bot } from 'lucide-react';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM"
      icon={<Bot size={12} />}
      color="var(--accent-purple)"
      handles={[
        { type: 'target', position: Position.Left, id: `${id}-system`, label: 'system' },
        { type: 'target', position: Position.Left, id: `${id}-prompt`, label: 'prompt' },
        { type: 'source', position: Position.Right, id: `${id}-response` },
      ]}
    >
      <span className="base-node__text">
        This is a LLM.
      </span>
    </BaseNode>
  );
};
