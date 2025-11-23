'use client';

import { forwardRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faTimes, faCircle } from '@fortawesome/free-solid-svg-icons';
import clsx from 'clsx';

interface InputFieldProps<T = string> {
  label: string;
  type?: 'text' | 'email' | 'password' | 'number';
  value: T;
  onChange: (value: T) => void;
  placeholder?: string;
  valid?: boolean;
  errorMsg?: string;
  id: string;
  required?: boolean;
}

const InputField = forwardRef<HTMLInputElement, InputFieldProps<any>>(
  ({ label, type = 'text', value, onChange, placeholder, valid, errorMsg, id, required = false }, ref) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (type === 'number') {
        const val = parseFloat(e.target.value);
        onChange(isNaN(val) ? 0 : val);
      } else {
        onChange(e.target.value);
      }
    };

    return (
      <div className="mb-4">
        <label htmlFor={id} className="block font-semibold mb-1">{label}</label>
        <div className="flex items-center gap-2">
          <input
            id={id}
            type={type}
            ref={ref}
            value={value}
            onChange={handleChange}
            placeholder={placeholder}
            aria-invalid={valid === false}
            required={required}
            className={clsx(
              'border p-2 rounded w-full bg-gray-800 text-white placeholder-gray-400',
              valid === false && 'border-red-500'
            )}
          />
          <FontAwesomeIcon
            icon={value ? (valid ? faCheck : faTimes) : faCircle}
            className={valid ? 'text-green-500' : value ? 'text-red-500' : 'text-gray-400'}
          />
        </div>
        {errorMsg && <p className="text-sm text-red-500 mt-1">{errorMsg}</p>}
      </div>
    );
  }
);

InputField.displayName = 'InputField';
export default InputField;