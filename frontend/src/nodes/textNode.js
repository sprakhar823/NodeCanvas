// textNode.js — Part 3: Dynamic variable handles + auto-resizing textarea

import { useState, useEffect, useRef, useMemo } from 'react';
import { Handle, Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { Type } from 'lucide-react';

const VAR_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  // Extract unique variables from text
  const variables = useMemo(() => {
    const matches = [];
    let match;
    const seen = new Set();
    const regex = new RegExp(VAR_REGEX.source, VAR_REGEX.flags);
    while ((match = regex.exec(text)) !== null) {
      if (!seen.has(match[1])) {
        seen.add(match[1]);
        matches.push(match[1]);
      }
    }
    return matches;
  }, [text]);

  // Auto-resize textarea
  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = el.scrollHeight + 'px';
    }
  }, [text]);

  const handleTextChange = (e) => {
    setText(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      icon={<Type size={12} />}
      color="var(--accent-orange)"
      handles={[
        { type: 'source', position: Position.Right, id: `${id}-output` },
      ]}
    >
      {/* Dynamic variable handles on the left */}
      {variables.map((varName, idx) => {
        const offset = ((idx + 1) / (variables.length + 1)) * 100;
        return (
          <div key={varName} style={{ position: 'relative' }}>
            <Handle
              type="target"
              position={Position.Left}
              id={`${id}-${varName}`}
              style={{ top: `${offset}%` }}
            />
            <span
              className="base-node__handle-label base-node__handle-label--left"
              style={{ top: `${offset}%`, transform: 'translateY(-50%)' }}
            >
              {varName}
            </span>
          </div>
        );
      })}

      <div className="base-node__field">
        <label className="base-node__label">Text</label>
        <textarea
          ref={textareaRef}
          className="base-node__textarea"
          value={text}
          onChange={handleTextChange}
          style={{ overflow: 'hidden' }}
        />
      </div>
    </BaseNode>
  );
};
