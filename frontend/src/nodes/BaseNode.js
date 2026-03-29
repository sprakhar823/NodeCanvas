// BaseNode.js — Core node abstraction component

import { useState, useCallback } from 'react';
import { Handle, Position } from 'reactflow';
import './BaseNode.css';

/**
 * BaseNode — Declarative wrapper for all pipeline nodes.
 *
 * Props:
 *   id       — ReactFlow node id
 *   title    — Display name in the header
 *   icon     — Emoji or short string for the icon badge
 *   color    — CSS color for accent (header bar, icon bg, handles)
 *   handles  — Array of { type, position, id, label? }
 *   fields   — Array of { name, type, label, options?, defaultValue? }
 *              type can be: 'text', 'select', 'textarea', 'number'
 *   children — Optional custom body content (overrides fields)
 *   data     — ReactFlow node data
 *   style    — Optional extra wrapper styles
 */
export const BaseNode = ({
  id,
  title,
  icon,
  color = 'var(--accent-purple)',
  handles = [],
  fields = [],
  children,
  data,
  style,
}) => {
  // Build initial field values from data or defaults
  const buildInitialValues = useCallback(() => {
    const vals = {};
    fields.forEach((f) => {
      vals[f.name] = data?.[f.name] ?? f.defaultValue ?? '';
    });
    return vals;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const [values, setValues] = useState(buildInitialValues);

  const handleChange = (fieldName, value) => {
    setValues((prev) => ({ ...prev, [fieldName]: value }));
  };

  // Group handles by position for even spacing
  const handlesByPosition = {};
  handles.forEach((h) => {
    const key = h.position;
    if (!handlesByPosition[key]) handlesByPosition[key] = [];
    handlesByPosition[key].push(h);
  });

  const renderHandles = () =>
    handles.map((h, idx) => {
      const group = handlesByPosition[h.position];
      const indexInGroup = group.indexOf(h);
      const total = group.length;
      const offset = ((indexInGroup + 1) / (total + 1)) * 100;
      const isHorizontal =
        h.position === Position.Left || h.position === Position.Right;

      return (
        <div key={h.id} style={{ position: 'relative' }}>
          <Handle
            type={h.type}
            position={h.position}
            id={h.id}
            style={isHorizontal ? { top: `${offset}%` } : { left: `${offset}%` }}
          />
          {h.label && (
            <span
              className={`base-node__handle-label base-node__handle-label--${
                h.position === Position.Left ? 'left' : 'right'
              }`}
              style={
                isHorizontal
                  ? { top: `${offset}%`, transform: 'translateY(-50%)' }
                  : {}
              }
            >
              {h.label}
            </span>
          )}
        </div>
      );
    });

  const renderField = (field) => {
    const val = values[field.name] ?? '';

    switch (field.type) {
      case 'select':
        return (
          <div className="base-node__field" key={field.name}>
            <label className="base-node__label">{field.label}</label>
            <select
              className="base-node__select"
              value={val}
              onChange={(e) => handleChange(field.name, e.target.value)}
            >
              {(field.options || []).map((opt) => (
                <option key={opt.value ?? opt} value={opt.value ?? opt}>
                  {opt.label ?? opt}
                </option>
              ))}
            </select>
          </div>
        );

      case 'textarea':
        return (
          <div className="base-node__field" key={field.name}>
            <label className="base-node__label">{field.label}</label>
            <textarea
              className="base-node__textarea"
              value={val}
              onChange={(e) => handleChange(field.name, e.target.value)}
              rows={3}
            />
          </div>
        );

      case 'number':
        return (
          <div className="base-node__field" key={field.name}>
            <label className="base-node__label">{field.label}</label>
            <input
              className="base-node__input"
              type="number"
              value={val}
              onChange={(e) => handleChange(field.name, e.target.value)}
            />
          </div>
        );

      case 'text':
      default:
        return (
          <div className="base-node__field" key={field.name}>
            <label className="base-node__label">{field.label}</label>
            <input
              className="base-node__input"
              type="text"
              value={val}
              onChange={(e) => handleChange(field.name, e.target.value)}
            />
          </div>
        );
    }
  };

  return (
    <div
      className="base-node"
      style={{ '--node-color': color, ...style }}
    >
      {renderHandles()}

      {/* Header */}
      <div className="base-node__header">
        <span className="base-node__icon">{icon}</span>
        <span className="base-node__title">{title}</span>
      </div>

      {/* Body */}
      <div className="base-node__body">
        {children ? children : fields.map(renderField)}
      </div>
    </div>
  );
};
