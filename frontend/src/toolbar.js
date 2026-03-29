// toolbar.js

import { DraggableNode } from './draggableNode';
import {
  Download,
  Upload,
  Bot,
  Type,
  StickyNote,
  Globe,
  GitBranch,
  Link,
  Timer,
} from 'lucide-react';

const nodeCategories = [
  { type: 'customInput', label: 'Input', icon: Download, color: 'var(--accent-blue)' },
  { type: 'customOutput', label: 'Output', icon: Upload, color: 'var(--accent-green)' },
  { type: 'llm', label: 'LLM', icon: Bot, color: 'var(--accent-purple)' },
  { type: 'text', label: 'Text', icon: Type, color: 'var(--accent-orange)' },
  { type: 'note', label: 'Note', icon: StickyNote, color: 'var(--accent-teal)' },
  { type: 'apiRequest', label: 'API', icon: Globe, color: 'var(--accent-cyan)' },
  { type: 'condition', label: 'Condition', icon: GitBranch, color: 'var(--accent-pink)' },
  { type: 'merger', label: 'Merger', icon: Link, color: 'var(--accent-indigo)' },
  { type: 'timer', label: 'Timer', icon: Timer, color: 'var(--accent-red)' },
];

export const PipelineToolbar = () => {
    return (
        <div className="toolbar">
            <div className="toolbar__nodes">
                {nodeCategories.map(({ type, label, icon: Icon, color }) => (
                    <DraggableNode
                        key={type}
                        type={type}
                        label={label}
                        icon={<Icon size={14} />}
                        color={color}
                    />
                ))}
            </div>
        </div>
    );
};
