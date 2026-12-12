
import React from "react";

const FormField = React.forwardRef(function FormField(
  {
    label,
    name,
    value,
    onChange,
    onBlur,
    error,
    type = "text",
    required = true,
    placeholder,
    as = "input",
    rows = 4,
    maxLength,
    autoComplete,
    hint
  },
  ref
) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  const describedBy = [
    hint ? hintId : null,
    error ? errorId : null
  ].filter(Boolean).join(" ") || undefined;

  const common = {
    id,
    name,
    value,
    onChange,
    onBlur,
    required,
    ref,
    placeholder,
    maxLength,
    autoComplete,
    "aria-invalid": error ? "true" : "false",
    "aria-required": required,
    "aria-describedby": describedBy
  };

  return (
    <div className={`form-field ${error ? "has-error" : ""}`}>

      <label htmlFor={id}>
        {label}
        {required && (
          <span className="required-mark"> *</span>
        )}
      </label>

      {as === "textarea" ? (
        <textarea
          {...common}
          rows={rows}
        />
      ) : (
        <input
          {...common}
          type={type}
        />
      )}

      {hint && (
        <small id={hintId} className="field-hint">
          {hint}
        </small>
      )}

      {error && (
        <small
          id={errorId}
          className="field-error"
          role="alert"
        >
          {error}
        </small>
      )}

    </div>
  );
});

export default FormField;
