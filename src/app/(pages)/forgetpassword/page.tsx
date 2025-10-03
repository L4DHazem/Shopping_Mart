"use client";

import React, { useState } from "react";
import { Input } from "@heroui/react";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";


const schema = zod.object({
    email: zod
        .string()
        .nonempty("Email is required")
        .email("Invalid email address"),
});

type ForgotForm = zod.infer<typeof schema>;

export default function ForgotPasswordPage() {
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotForm>({
        resolver: zodResolver(schema),
        defaultValues: { email: "" },
        mode: "onBlur",
        reValidateMode: "onBlur",
    });

    async function onSubmit(data: ForgotForm) {
        try {
            setLoading(true);
            setApiError(null);

            const res = await fetch(
                "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ email: data.email }),
                }
            );

            const json = await res.json();
            console.log("forgotPasswords response:", json);


            if (res.ok) {

                toast.success("Check your email for reset link.");

                setTimeout(() => router.push("/verifycode"), 1500);
            } else {
                setApiError(json.message || "Something went wrong.");
            }
        } catch (err) {
            setApiError("Network error, please try again.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <Toaster position="top-center" />
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
                    <h1 className="text-3xl font-bold text-center mb-6">
                        Forgot Password
                    </h1>
                    <p className="text-center text-gray-600 mb-4">
                        Enter your email address and we'll send you a link to reset your password.
                    </p>

                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                        <div>
                            <Input
                                variant="bordered"
                                {...register("email")}
                                type="email"
                                isInvalid={!!errors.email}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        <Button type="submit" disabled={loading}>
                            {loading ? "Sending..." : "Send Reset Link"}
                        </Button>

                        {apiError && (
                            <p className="text-red-500 text-center mt-2">{apiError}</p>
                        )}
                    </form>
                </div>
            </div>
        </>
    );
}
