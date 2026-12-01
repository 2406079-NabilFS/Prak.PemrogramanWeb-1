
"use client"

import { useActionState } from "react"
import Link from "next/link"
import { loginAction } from "@/action/auth"

export default function LoginPage() {
    const [state, formAction, pending] = useActionState(
        loginAction,
        undefined
    )

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
                <h1 className="mb-2 text-3xl font-bold text-gray-800">
                    Login
                </h1>

                <p className="mb-6 text-sm text-gray-500">
                    Silakan masuk menggunakan akun Anda.
                </p>

                <form action={formAction} className="space-y-4">
                    <input
                        type="email"
                        name="email"
                        placeholder="Masukkan email"
                        required
                        className="w-full rounded-lg border border-gray-300 p-3"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Masukkan password"
                        required
                        className="w-full rounded-lg border border-gray-300 p-3"
                    />

                    {state?.error && (
                        <p className="rounded-lg bg-red-100 p-3 text-sm text-red-600">
                            {state.error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={pending}
                        className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white disabled:opacity-50"
                    >
                        {pending ? "Memproses..." : "Masuk"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Belum punya akun?{" "}
                    <Link href="/register" className="text-blue-600 hover:underline">
                        Daftar
                    </Link>
                </p>
            </div>
        </main>
    )
}
