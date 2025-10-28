import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import jwt from "jsonwebtoken"

function roleNameToSlug(name?: string | null): string {
    if (!name) return ""
    const normalized = name.toLowerCase()
    if (normalized.includes("administrador")) return "admin"
    if (normalized.includes("coordenador")) return "coordenador"
    if (normalized.includes("supervisor")) return "supervisor"
    if (normalized.includes("aluno")) return "aluno"
    return ""
}

export const dynamic = "force-dynamic"

export async function GET(request: Request) {
    try {
        const authHeader = request.headers.get("authorization")

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return NextResponse.json({ error: "Token não fornecido" }, { status: 401 })
        }

        const token = authHeader.substring(7) // Remove "Bearer "
        const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-key"

        let decoded: any
        try {
            decoded = jwt.verify(token, JWT_SECRET)
        } catch (error) {
            return NextResponse.json({ error: "Token inválido" }, { status: 401 })
        }

        // Buscar usuário
        const user = await prisma.user.findUnique({
            where: { id: decoded.userId },
            include: {
                role: true
            }
        })

        if (!user) {
            return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 })
        }

        if (user.status !== "ativo") {
            return NextResponse.json({ error: "Usuário inativo" }, { status: 401 })
        }

        const formatted = {
            id: user.id,
            name: user.name,
            email: user.email,
            ra: user.ra,
            course: user.course,
            role: roleNameToSlug(user.role?.name),
            roleId: user.roleId,
            status: user.status,
            emailVerified: user.emailVerified,
            lastLogin: user.lastLogin,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
        }

        return NextResponse.json(formatted)
    } catch (error) {
        console.error("[AUTH_ME][GET]", error)
        return NextResponse.json({ error: "Erro ao verificar autenticação" }, { status: 500 })
    }
}
