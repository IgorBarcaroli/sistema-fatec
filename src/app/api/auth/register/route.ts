import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"

export const dynamic = "force-dynamic"

function roleSlugToName(slug: string): string | null {
    const map: Record<string, string> = {
        admin: "Administrador",
        coordenador: "Coordenador",
        aluno: "Aluno",
        supervisor: "Supervisor",
    }
    return map[slug] ?? null
}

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
        const { name, email, password, ra, course, role } = body

        // Validações
        if (!name || !email || !password || !role) {
            return NextResponse.json({
                error: "Campos obrigatórios: name, email, password, role"
            }, { status: 400 })
        }

        // Verificar se email já existe
        const existingUser = await prisma.user.findUnique({
            where: { email }
        })

        if (existingUser) {
            return NextResponse.json({
                error: "Email já cadastrado"
            }, { status: 400 })
        }

        // Verificar se RA já existe (se fornecido)
        if (ra) {
            const existingRA = await prisma.user.findFirst({
                where: { ra }
            })

            if (existingRA) {
                return NextResponse.json({
                    error: "RA já cadastrado"
                }, { status: 400 })
            }
        }

        // Buscar role por slug (converte para nome); fallback: tentar nome direto
        const roleName = roleSlugToName(role) || role
        const roleData = await prisma.role.findFirst({
            where: { name: roleName }
        })

        // Hash da senha
        const hashedPassword = await bcrypt.hash(password, 12)

        // Criar usuário
        const created = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                ra: ra || null,
                course: course || null,
                roleId: roleData ? roleData.id : null,
                status: "ativo"
            },
            include: { role: true }
        })

        const formatted = {
            id: created.id,
            name: created.name,
            email: created.email,
            ra: created.ra,
            course: created.course,
            role: roleNameToSlug(created.role?.name),
            roleId: created.roleId,
            status: created.status,
            emailVerified: created.emailVerified,
            createdAt: created.createdAt
        }

        return NextResponse.json(formatted, { status: 201 })
    } catch (error) {
        console.error("[AUTH_REGISTER][POST]", error)
        return NextResponse.json({ error: "Erro ao criar usuário" }, { status: 500 })
    }
}
