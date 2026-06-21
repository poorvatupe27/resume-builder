import React from 'react';
import './common.css';

/**
 * Reusable input field component with label.
 * Supports text inputs and textareas.
 *
 * @param {object} props
 * @param {string} props.label - Field label text
 * @param {string} [props.type='text'] - Input type
 * @param {string} props.value - Current value
 * @param {function} props.onChange - Change handler
 * @param {string} [props.placeholder] - Placeholder text
 * @param {boolean} [props.textarea=false] - Render as textarea
 * @param {number} [props.rows=3] - Textarea rows
 * @param {string} [props.name] - Input name attribute
 */
const InputField = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  textarea = false,
  rows = 3,
  name,
}) => {
  return (
    <div className="input-field">
      {label && <label htmlFor={name}>{label}</label>}
      {textarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={rows}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
        />
      )}
    </div>
  );
};

export default InputField;
