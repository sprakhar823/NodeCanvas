// timerNode.js — Scheduled trigger with delay field

import { BaseNode } from './BaseNode';
import { Position } from 'reactflow';
import { Timer } from 'lucide-react';

export const TimerNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Timer"
      icon={<Timer size={12} />}
      color="var(--accent-red)"
      handles={[
        { type: 'source', position: Position.Right, id: `${id}-trigger` },
      ]}
      fields={[
        {
          name: 'delay',
          type: 'number',
          label: 'Delay (ms)',
          defaultValue: 1000,
        },
      ]}
    />
  );
};
