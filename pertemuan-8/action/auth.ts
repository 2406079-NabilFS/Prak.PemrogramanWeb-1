
"use server"

import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"

export async function registerAction(
    prevState: { error?: string } | undefined,
    formData: FormData
) {
    const name = (formData.get("name") as string)?.trim()
    const nim = (formData.get("nim") as string)?.trim()
    const email = (formData.get("email") as string)?.trim().toLowerCase()
    const password = formData.get("password") as string

    if (!name || !email || !password) {
        return {
            error: "Nama, email, dan password harus diisi"
        }
    }

    if (password.length < 6) {
        return {
            error: "Password minimal 6 karakter"
        }
    }

    const existUser = await prisma.user.findUnique({
        where: { email }
    })

    if (existUser) {
        return {
            error: "Email sudah digunakan"
        }
    }

    const hashPassword = await bcrypt.hash(password, 10)

    await prisma.user.create({
        data: {
            name,
            nim: nim || null,
            email,
            password: hashPassword
        }
    })

    redirect("/login")
}

export async function loginAction(
    prevState: { error?: string } | undefined,
    formData: FormData
) {
    const email = (formData.get("email") as string)?.trim().toLowerCase()
    const password = formData.get("password") as string

    if (!email || !password) {
        return {
            error: "Email dan password harus diisi"
        }
    }

    const user = await prisma.user.findUnique({
        where: { email }
    })

    if (!user) {
        return {
            error: "Email atau password salah"
        }
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
        return {
            error: "Email atau password salah"
        }
    }

    const sessionPayload = JSON.stringify({
        id: user.id,
        name: user.name,
        nim: user.nim,
        email: user.email,
        role: user.role,
        loginAt: new Date().toISOString(),
    })

    const cookieStore = await cookies()

    cookieStore.set("praktikum_session", sessionPayload, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24,
        path: "/",
    })

    redirect("/dashboard")
}

export async function logoutAction() {
    const cookieStore = await cookies()
    cookieStore.delete("praktikum_session")
    redirect("/login")
}
