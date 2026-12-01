
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Suspense } from "react"

async function ProfileContent() {
    const cookieStore = await cookies()
    const session = cookieStore.get("praktikum_session")

    if (!session) {
        redirect("/login")
    }

    let user

    try {
        user = JSON.parse(session.value)
    } catch {
        redirect("/login")
    }

    return (
        <main className="min-h-screen bg-gray-100 p-8">
            <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-lg">
                <h1 className="mb-2 text-3xl font-bold text-gray-800">
                    Profil Pengguna
                </h1>

                <p className="mb-8 text-gray-500">
                    Informasi akun Anda.
                </p>

                <div className="space-y-5">
                    <div>
                        <p className="text-sm text-gray-500">Nama Lengkap</p>
                        <p className="font-semibold text-gray-800">{user.name}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">NIM</p>
                        <p className="font-semibold text-gray-800">{user.nim || "-"}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="font-semibold text-gray-800">{user.email}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Role</p>
                        <p className="font-semibold text-gray-800">{user.role}</p>
                    </div>
                </div>

                <Link
                    href="/dashboard"
                    className="mt-8 inline-block rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
                >
                    Kembali ke Dashboard
                </Link>
            </div>
        </main>
    )
}

export default function ProfilePage() {
    return (
        <Suspense fallback={<p className="p-8">Memuat profil...</p>}>
            <ProfileContent />
        </Suspense>
    )
}
