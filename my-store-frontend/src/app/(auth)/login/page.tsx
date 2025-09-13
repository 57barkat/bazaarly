"use client";

import Form from "@/components/forms/Form";
import { AppDispatch, RootState } from "@/store/store";
import { LoginFormValues } from "@/types/globalTypesFile";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/navigation"; 
import { login } from "@/features/auth/authSlice"; 

export default function LoginPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { status, error } = useSelector((state: RootState) => state.auth);
  const router = useRouter();

  const handleLogin = async (data: LoginFormValues) => {
    const result = await dispatch(login(data));
    console.log(result)
    if (login.fulfilled.match(result)) {
      router.push("/");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <Form<LoginFormValues>
        title="Login"
        buttonText={status === "loading" ? "Logging in..." : "Login"}
        fields={[
          { name: "email", type: "email", placeholder: "Enter your email" },
          { name: "password", type: "password", placeholder: "Enter your password" },
        ]}
        onSubmit={handleLogin}
      />
      {error && <p className="text-red-500 mt-2">{error}</p>}
    </div>
  );
}
