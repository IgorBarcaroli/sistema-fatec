import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const dynamic = "force-dynamic"

function roleNameToSlug(name?: string | null): string {
    if (!name) return ""
    const normalized = name.toLowerCase()
    if (normalized.includes("administrador")) return "admin"
    if (normalized.includes("coordenador")) return "coordenador"
    if (normalized.includes("supervisor")) return "supervisor"
    if (normalized.includes("aluno")) return "aluno"
    return ""
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { email, password } = body

        // Validações
        if (!email || !password) {
            return NextResponse.json({
                error: "Email e senha são obrigatórios"
            }, { status: 400 })
        }

        // Buscar usuário
        const user = await prisma.user.findUnique({
            where: { email },
            include: {
                role: true
            }
        })

        if (!user) {
            return NextResponse.json({
                error: "Credenciais inválidas"
            }, { status: 401 })
        }

        // Verificar status do usuário
        if (user.status !== "ativo") {
            return NextResponse.json({
                error: "Usuário inativo"
            }, { status: 401 })
        }

        // Verificar senha
        const isPasswordValid = await bcrypt.compare(password, user.password)
        if (!isPasswordValid) {
            return NextResponse.json({
                error: "Credenciais inválidas"
            }, { status: 401 })
        }

        // Atualizar último login
        await prisma.user.update({
            where: { id: user.id },
            data: { lastLogin: new Date() }
        })

        // Gerar JWT
        const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-key"
        const roleSlug = roleNameToSlug(user.role?.name)
        const token = jwt.sign(
            {
                userId: user.id,
                email: user.email,
                role: roleSlug
            },
            JWT_SECRET,
            { expiresIn: "24h" }
        )

        // Retornar dados do usuário (sem senha) e token
        const userData = {
            id: user.id,
            name: user.name,
            email: user.email,
            ra: user.ra,
            course: user.course,
            role: roleSlug,
            roleId: user.roleId,
            status: user.status,
            emailVerified: user.emailVerified,
            lastLogin: new Date()
        }

        return NextResponse.json({
            user: userData,
            token
        })
    } catch (error) {
        console.error("[AUTH_LOGIN][POST]", error)
        return NextResponse.json({ error: "Erro ao fazer login" }, { status: 500 })
    }
}
