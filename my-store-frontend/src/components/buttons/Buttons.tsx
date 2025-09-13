import { ButtonProps, ButtonVariant } from "@/types/globalTypesFile";

 

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-blue-600 text-white hover:bg-blue-700",
  secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

export default function Button({ label, variant = "primary", ...props }: ButtonProps) {
  const baseClasses = "p-2 rounded transition";
  const classes = `${baseClasses} ${variantClasses[variant]}`;

  return (
    <button className={classes} {...props}>
      {label}
    </button>
  );
}
