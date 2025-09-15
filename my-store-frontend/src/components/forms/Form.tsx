'use client';

import { FormProps, Field } from '@/types/globalTypesFile';
import { useForm, FieldValues, Path } from 'react-hook-form';
import Input from '../inputs/Inputs';
import Button from '../buttons/Buttons';

export default function Form<T extends FieldValues>({
  title,
  buttonText,
  fields,
  onSubmit,
}: FormProps<T>) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<T>();

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">{title}</h1>

      {fields?.map((field: Field<T>) => (
        <div key={field.name}>
          <Input
            label={field.name.charAt(0).toUpperCase() + field.name.slice(1)}
            type={field.type}
            placeholder={field.placeholder}
            disabled={field.disabled || false}
            value={field.value}
            {...register(field.name, field.validation)}
          />
          {errors[field.name] && (
            <p className="text-red-500 text-sm mt-1">{String(errors[field.name]?.message)}</p>
          )}
        </div>
      ))}

      <Button type="submit" variant="primary" label={buttonText} />
    </form>
  );
}
