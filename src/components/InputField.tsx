interface InputFieldProps {
  id: string
  label: string
  value: string
  suffix?: string
  prefix?: string
  hint?: string
  error?: string
  inputMode?: 'decimal' | 'numeric'
  onChange: (value: string) => void
}

export function InputField({
  id,
  label,
  value,
  suffix,
  prefix,
  hint,
  error,
  inputMode = 'decimal',
  onChange,
}: InputFieldProps) {
  const descriptionId = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div className={`field${error ? ' field-invalid' : ''}`}>
      <label htmlFor={id}>{label}</label>
      <div className="input-wrap">
        {prefix && <span className="input-affix input-prefix">{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode={inputMode}
          autoComplete="off"
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={descriptionId}
          onChange={(event) => onChange(event.target.value)}
        />
        {suffix && <span className="input-affix input-suffix">{suffix}</span>}
      </div>
      {error ? (
        <p className="field-message field-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="field-message" id={`${id}-hint`}>{hint}</p>
      ) : null}
    </div>
  )
}
