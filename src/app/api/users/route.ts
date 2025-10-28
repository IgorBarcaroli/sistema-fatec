import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { Prisma } from "@prisma/client"

export const dynamic = "force-dynamic"

// Helpers to translate between UI slugs and DB role names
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

export async function GET() {
    try {
        const users = await prisma.user.findMany({
            include: {
                role: true
            },
            orderBy: { createdAt: "desc" }
        })

        // Formatar resposta para incluir role como slug esperado pelo frontend
        const formattedUsers = users.map(user => ({
            id: user.id,
            name: user.name,
            email: user.email,
            ra: user.ra,
            course: user.course,
            status: user.status,
            lastLogin: user.lastLogin,
            emailVerified: user.emailVerified,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt,
            role: roleNameToSlug(user.role?.name),
        }))

        return NextResponse.json(formattedUsers)
    } catch (error) {
        console.error("[USERS][GET]", error)
        return NextResponse.json({ error: "Erro ao listar usuários" }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, email, password, ra, course, role, roleId } = body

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

        // Hash da senha
        const hashedPassword = await bcrypt.hash(password, 12)

        // Resolver roleId a partir do roleId fornecido ou slug de role
        let roleData = null
        if (roleId) {
            roleData = await prisma.role.findUnique({
                where: { id: roleId }
            })
        } else if (role) {
            const roleName = roleSlugToName(role)
            if (roleName) {
                roleData = await prisma.role.findFirst({
                    where: { name: roleName }
                })
            }
        }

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
            include: {
                role: true
            }
        })

        // Formatar resposta com role como slug
        const formattedUser = {
            id: created.id,
            name: created.name,
            email: created.email,
            ra: created.ra,
            course: created.course,
            status: created.status,
            emailVerified: created.emailVerified,
            createdAt: created.createdAt,
            updatedAt: created.updatedAt,
            role: roleNameToSlug(created.role?.name)
        }

        return NextResponse.json(formattedUser, { status: 201 })
    } catch (error) {
        console.error("[USERS][POST]", error)
        return NextResponse.json({ error: "Erro ao criar usuário" }, { status: 500 })
    }
}
