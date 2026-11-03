import { useController, type Control, type FieldValues, type Path } from 'react-hook-form';

interface FormInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  type?: 'text' | 'email' | 'password';
  autoComplete?: string;
  placeholder?: string;
  hint?: string;
}

export const FormInput = <T extends FieldValues>({
  name,
  control,
  label,
  type = 'text',
  autoComplete,
  placeholder,
  hint,
}: FormInputProps<T>) => {
  const { field, fieldState } = useController({ name, control });
  const error = fieldState.error;

  return (
    <div>
      {label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        id={name}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        {...field}
        value={field.value ?? ''}
        className={`mt-1 w-full rounded border px-3 py-2 focus:outline-none ${
          error ? 'border-red-500 focus:border-red-500' : 'border-gray-300 focus:border-blue-500'
        }`}
      />
      {hint && !error && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
      {error && <p className="mt-1 text-sm text-red-600">{error.message}</p>}
    </div>
  );
};
