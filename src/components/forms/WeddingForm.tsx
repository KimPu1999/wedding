import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
export function WeddingFormField({
  label,
  hint,
  error,
  children,
  required = false,
}: {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  const id = `field-${label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <div className="wedding-field">
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {hint && !error && <small id={`${id}-hint`}>{hint}</small>}
      {error && (
        <small className="wedding-field__error" role="alert">
          {error}
        </small>
      )}
    </div>
  );
}
export function WeddingInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className="wedding-input" {...props} />;
}
export function WeddingTextarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className="wedding-input wedding-textarea" {...props} />;
}
