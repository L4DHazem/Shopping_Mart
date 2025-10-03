
"use client";

import React, { useState } from "react";
import { Button, Input } from "@heroui/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast, { Toaster } from "react-hot-toast";

const schema = zod
  .object({
    name: zod
      .string()
      .nonempty("Name is required")
      .min(3, "Name must be at least 3 characters")
      .max(20, "Name must be less than 20 characters"),

    email: zod
      .string()
      .nonempty("Email is required")
      .regex(
        /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
        "Invalid email format"
      ),

    password: zod
      .string()
      .nonempty("Password is required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/,
        "Password must have at least 6 characters, uppercase, lowercase, number and symbol"
      ),

    rePassword: zod.string().nonempty("Confirm Password is required"),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"],
    message: "Passwords do not match",
  });

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const router = useRouter();

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(schema),
    mode: "onBlur",
    reValidateMode: "onBlur",
  });

  async function signup(userdata: any) {
    try {
      setLoading(true);
      setApiError(null);

      const res = await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userdata),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("Account created successfully");
        setTimeout(() => router.push("/login"), 1500);
      } else {
        setApiError(data.message || "Signup failed");
      }
    } catch (err) {
      setApiError("Network error, please try again.");
    } 
      setLoading(false);
  }

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
          <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
            Register
          </h1>

          <form onSubmit={handleSubmit(signup)} className="flex flex-col gap-4">
            
            <div>
              <Input
                variant="bordered"
                label="Name"
                {...register("name")}
                type="text"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            
            <div>
              <Input
                variant="bordered"
                label="Email"
                {...register("email")}
                type="email"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            
            <div>
              <Input
                variant="bordered"
                label="Password"
                {...register("password")}
                type="password"
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            
            <div>
              <Input
                variant="bordered"
                label="Confirm Password"
                {...register("rePassword")}
                type="password"
              />
              {errors.rePassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.rePassword.message}
                </p>
              )}
            </div>

            <Button isLoading={loading} type="submit" className="mt-4 bg-black text-white rounded-lg ">
              Register
            </Button>

            <p className="text-center text-gray-600 mt-2">
              Already have an account?{" "}
              <Link href="/login" className="text-blue-600 font-semibold">
                Login
              </Link>
            </p>

            {apiError && (
              <span className="text-center text-red-500 block">{apiError}</span>
            )}
          </form>
        </div>
      </div>
    </>
  );
}







