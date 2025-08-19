import React from "react";

// Define props type for InputField
export type InputFieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;            // Optional label text above the input
  value?: string;            // Current value of the input
  placeholder?: string;      // Placeholder text
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  invalid?: boolean;         // true = input shows red border
  errorMessage?: string;     // Text displayed below input if invalid
};

// ForwardRef component for programmatic focus support
export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      label,
      value,
      placeholder,
      onChange,
      invalid = false,
      errorMessage,
      className,
      ...rest
    },
    ref
  ) => {
    return (
      <div className="w-full">
        {/* Label */}
        {label && (
          <label className="block mb-1 text-sm font-medium text-gray-700">
            {label}
          </label>
        )}

        {/* Input */}
        <div className="relative flex items-center">
          <input
            {...rest}
            ref={ref}
            value={value ?? ""}
            placeholder={placeholder}
            onChange={onChange}
            aria-invalid={invalid}
            className={`
              w-full rounded-md outline-none transition px-3 py-2 text-base border
              ${invalid ? "border-red-500 focus:ring-2 focus:ring-red-500" : "border-gray-400 focus:ring-2 focus:ring-blue-500"}
              ${className ?? ""}
            `}
          />
        </div>

        {/* Error message */}
        {invalid && errorMessage && (
          <p className="mt-1 text-sm text-red-600">{errorMessage}</p>
        )}
      </div>
    );
  }
);

InputField.displayName = "InputField";
