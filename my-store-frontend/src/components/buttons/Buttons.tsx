import { ButtonProps } from "@/types/globalTypesFile";

 

export default function Button({ label, ...props }: ButtonProps) {
  return (
    <button
      className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
      {...props}
    >
      {label}
    </button>
  )
}
