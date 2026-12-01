
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Suspense } from "react"

async function DashboardContent() {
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
            <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg">
                <h1 className="mb-3 text-3xl font-bold text-gray-800">
                    Dashboard
                </h1>

                <p className="mb-6 text-gray-600">
                    Selamat datang, {user.name}!
                </p>

                <div className="space-y-3">
                    <p><strong>Nama:</strong> {user.name}</p>
                    <p><strong>NIM:</strong> {user.nim || "-"}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>Role:</strong> {user.role}</p>
                </div>

                <Link
                    href="/dashboard/profile"
                    className="mt-6 inline-block rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
                >
                    Lihat Profil
                </Link>
            </div>
        </main>
    )
}

export default function DashboardPage() {
    return (
        <Suspense fallback={<p className="p-8">Memuat dashboard...</p>}>
            <DashboardContent />
        </Suspense>
    )
}
