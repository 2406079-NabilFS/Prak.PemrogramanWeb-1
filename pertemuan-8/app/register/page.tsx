"use client"

import { useActionState } from "react"
import Link from "next/link"
import { registerAction } from "@/action/auth"

export default function RegisterPage() {
    const [state, formAction, pending] = useActionState(
        registerAction,
        undefined
    )

    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
            <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
                <h1 className="mb-2 text-3xl font-bold text-gray-800">
                    Registrasi
                </h1>

                <p className="mb-6 text-sm text-gray-500">
                    Silakan daftarkan akun mahasiswa Anda.
                </p>

                <form action={formAction} className="space-y-4">
                    <input name="name" type="text" placeholder="Nama Lengkap" required className="w-full rounded-lg border p-3 text-gray-800" />
                    <input name="nim" type="text" placeholder="NIM (Opsional)" className="w-full rounded-lg border p-3 text-gray-800" />
                    <input name="email" type="email" placeholder="Email" required className="w-full rounded-lg border p-3 text-gray-800" />
                    <input name="password" type="password" placeholder="Password minimal 6 karakter" required minLength={6} className="w-full rounded-lg border p-3 text-gray-800" />

                    {state?.error && (
                        <p className="rounded-lg bg-red-100 p-3 text-sm text-red-600">
                            {state.error}
                        </p>
                    )}

                    <button type="submit" disabled={pending} className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white disabled:opacity-50">
                        {pending ? "Memproses..." : "Daftar Sekarang"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-gray-600">
                    Sudah punya akun?{" "}
                    <Link href="/login" className="text-blue-600 hover:underline">
                        Login
                    </Link>
                </p>
            </div>
        </main>
    )
}