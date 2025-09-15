import { ButtonHTMLAttributes, InputHTMLAttributes } from 'react';
import { RegisterOptions, FieldValues, Path, SubmitHandler } from 'react-hook-form';

export interface Field<T extends FieldValues = any> {
  name: Path<T>;
  type: string;
  placeholder: string;
  disabled?: boolean;
  value?: string;
  validation?: RegisterOptions<T, Path<T>>;
}

export interface FormProps<T extends FieldValues = any> {
  title: string;
  buttonText: string;
  fields?: Field<T>[];
  onSubmit: SubmitHandler<T>;
}
export type LoginFormValues = {
  email: string;
  password: string;
};

export type RegisterFormValues = {
  name: string;
  email: string;
  password: string;
};

export type ButtonVariant = 'primary' | 'secondary' | 'danger';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: ButtonVariant;
}
export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}
