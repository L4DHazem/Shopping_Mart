"use client";

import React, { useState } from "react";
import { Input } from "@heroui/react";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";

const schema = zod
    .object({
        currentPassword: zod.string().min(1, "Current password is required"),
        newPassword: zod
            .string()
            .min(8, "Password must be at least 8 characters")
            .regex(
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/,
                "Password must contain uppercase, lowercase, number, and symbol"
            ),
        rePassword: zod.string().nonempty("Confirm password is required"),
    })
    .refine((data) => data.newPassword === data.rePassword, {
        message: "Passwords do not match",
        path: ["rePassword"],
    });

type ChangePwdForm = zod.infer<typeof schema>;

export default function ChangePasswordPage() {
    const { data: session, status } = useSession();
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState<string | null>(null);
    const router = useRouter();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ChangePwdForm>({
        resolver: zodResolver(schema),
        defaultValues: {
            currentPassword: "",
            newPassword: "",
            rePassword: "",
        },
    });

    async function onSubmit(values: ChangePwdForm) {
        if (!session?.expires) {
            toast.error("You must be logged in");
            return;
        }

        try {
            setLoading(true);
            setApiError(null);

            const res = await fetch(
                "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${session.expires}`,
                    },
                    body: JSON.stringify({
                        currentPassword: values.currentPassword,
                        password: values.newPassword,
                        rePassword: values.rePassword,
                    }),
                }
            );

            const json = await res.json();
            console.log("changeMyPassword response:", json);

            if (res.ok) {
                toast.success("Password changed successfully!");
                setTimeout(() => router.push("/profile"), 1500);
            } else {
                setApiError(json.message || "Failed to change password");
            }
        } catch {
            setApiError("Network error, please try again.");
        } finally {
            setLoading(false);
        }
    }

    if (status === "loading") return <p>Loading...</p>;
    if (status === "unauthenticated") {
        router.push("/login");
        return null;
    }

    return (
        <>
            <Toaster position="top-center" />
            <div className="min-h-screen flex items-center justify-center bg-gray-100">
                <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
                    <h1 className="text-3xl font-bold text-center mb-6">
                        Change Your Password
                    </h1>
                    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
                        <Input
                            type="password"
                            placeholder="Current Password"
                            {...register("currentPassword")}
                            isInvalid={!!errors.currentPassword}
                            errorMessage={errors.currentPassword?.message}
                        />
                        <Input
                            type="password"
                            placeholder="New Password"
                            {...register("newPassword")}
                            isInvalid={!!errors.newPassword}
                            errorMessage={errors.newPassword?.message}
                        />
                        <Input
                            type="password"
                            placeholder="Confirm Password"
                            {...register("rePassword")}
                            isInvalid={!!errors.rePassword}
                            errorMessage={errors.rePassword?.message}
                        />

                        <Button disabled={loading} type="submit" className="w-full">
                            {loading ? "Changing..." : "Change Password"}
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


