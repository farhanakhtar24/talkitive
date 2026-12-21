"use client";
import clsx from "clsx";
import React from "react";
import {
  FieldErrors,
  FieldValues,
  RegisterOptions,
  UseFormRegister,
} from "react-hook-form";

interface InputProps {
  label: string;
  id: string;
  type?: string;
  autoComplete?: string;
  rules?: RegisterOptions;
  register: UseFormRegister<FieldValues>;
  errors: FieldErrors;
  disabled?: boolean;
}

const Input = ({
  label,
  id,
  type = "text",
  autoComplete = "off",
  rules,
  register,
  errors,
  disabled,
}: InputProps) => {
  const error = errors[id]?.message;

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        disabled={disabled}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...register(id, rules)}
        className={clsx("field", error && "border-danger")}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger">
          {String(error)}
        </p>
      )}
    </div>
  );
};

export default Input;
