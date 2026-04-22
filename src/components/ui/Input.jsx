export default function Input({
  label,
  type = "text",
  placeholder = "",
  value,
  onChange,
  name,
  min,
  disabled = false,
  as = "input",
  rows = 3,
}) {
  return (
    <div className="input-group">
      {label && <label className="input-label">{label}</label>}

      {as === "textarea" ? (
        <textarea
          className="input-control textarea-control"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          name={name}
          rows={rows}
          disabled={disabled}
        />
      ) : (
        <input
          className="input-control"
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          name={name}
          min={min}
          disabled={disabled}
        />
      )}
    </div>
  );
}