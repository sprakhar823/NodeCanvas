// noteNode.js — Annotation node with no handles

import { BaseNode } from './BaseNode';
import { StickyNote } from 'lucide-react';

export const NoteNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      data={data}
      title="Note"
      icon={<StickyNote size={12} />}
      color="var(--accent-teal)"
      handles={[]}
      fields={[
        {
          name: 'note',
          type: 'textarea',
          label: 'Note',
          defaultValue: 'Add your notes here…',
        },
      ]}
    />
  );
};
