import { InputProps } from '@/types/globalTypesFile';

export default function Input({ label, value, disabled, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm font-medium">{label}</label>}
      <input
        className={`border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none ${
          disabled ? 'bg-gray-100 cursor-not-allowed' : ''
        }`}
        value={value}
        disabled={disabled}
        {...props}
      />
    </div>
  );
}
