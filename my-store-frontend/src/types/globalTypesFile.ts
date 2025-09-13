import { ButtonHTMLAttributes, InputHTMLAttributes } from 'react';
import { FieldValues, SubmitHandler } from 'react-hook-form';

export interface Field {
  name: string;
  type: string;
  placeholder: string;
  disabled?: boolean;
  value?: string;
}

export interface FormProps<T extends FieldValues = any> {
  title: string;
  buttonText: string;
  fields?: Field[];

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
