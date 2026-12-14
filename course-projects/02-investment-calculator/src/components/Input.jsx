export default function Input({
    label,
    description,
    error,
    id,
    ...props
}) {
    return (
        <div className="input-group">
            <label htmlFor={id}>{label}</label>

            <input
                id={id}
                className={error ? 'input-invalid' : undefined}
                aria-invalid={Boolean(error)}
                aria-describedby={`${id}-description`}
                {...props}
            />

            <small
                id={`${id}-description`}
                className={error ? 'input-error' : undefined}
            >
                {error || description}
            </small>
        </div>
    );
}