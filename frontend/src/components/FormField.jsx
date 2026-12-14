function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  autoComplete,
  maxLength,
  placeholder,
  icon,
}) {
  return (
    <div className="form-field">
      <label htmlFor={name}>{label}</label>
      <div className={`field-control${icon ? ' has-leading-icon' : ''}`}>
        {icon === 'user' && (
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z" />
          </svg>
        )}
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          maxLength={maxLength}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          required
        />
      </div>
      {error && <span className="field-error" id={`${name}-error`}>{error}</span>}
    </div>
  )
}

export default FormField
