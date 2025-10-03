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
    resetCode: zod
        .string()
        .nonempty("Reset code is required")
        .length(6, "Code must be 6 digits"),
});

type VerifyForm = zod.infer<typeof schema>;

export default function VerifyResetCodePage() {
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<VerifyForm>({
        resolver: zodResolver(schema),
        defaultValues: { resetCode: "" },
    });

    async function onSubmit(data: VerifyForm) {
        try {
            setLoading(true);
            setApiError(null);

            const res = await fetch(
                "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ resetCode: data.resetCode }),
                }
            );

            const json = await res.json();
            console.log("verifyResetCode response:", json);

            if (res.ok) {

                if (json.token) {
                    localStorage.setItem("resetToken", json.token);
                }
                if (json.email) {
                    localStorage.setItem("resetEmail", json.email);
                }


                toast.success("Code verified! You can reset your password now.");
                setTimeout(() => router.push("/resetpassword"), 1500);
            } else {
                setApiError(json.message || "Invalid reset code");
            }
        } catch {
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
                        Verify Reset Code
                    </h1>
                    <p className="text-center text-gray-600 mb-4">
                        Please enter the 6-digit code sent to your email.
                    </p>

                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                        <div>
                            <Input
                                variant="bordered"
                                {...register("resetCode")}
                                isInvalid={!!errors.resetCode}
                            />
                            {errors.resetCode && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.resetCode.message}
                                </p>
                            )}
                        </div>

                        <Button
                            disabled={loading}
                            type="submit"
                            className="w-full py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white"
                        >
                            {loading ? "Verifying..." : "Verify Code"}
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
