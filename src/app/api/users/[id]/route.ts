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

export async function GET(_req: Request, { params }: { params: { id: string } }) {
    try {
        const user = await prisma.user.findUnique({
            where: { id: params.id },
            include: {
                role: true
            }
        })
        if (!user) return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 })

        // Formatar resposta
        const formattedUser = {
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
        }

        return NextResponse.json(formattedUser)
    } catch (error) {
        console.error("[USERS_ID][GET]", error)
        return NextResponse.json({ error: "Erro ao buscar usuário" }, { status: 500 })
    }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
    try {
        const body = await request.json()
        const { name, email, password, ra, course, role, roleId, status } = body

        // Buscar usuário atual
        const currentUser = await prisma.user.findUnique({
            where: { id: params.id },
            include: {
                role: true
            }
        })

        if (!currentUser) {
            return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 })
        }

        // Preparar dados para atualização
        const updateData: any = {}

        if (name) updateData.name = name
        if (email && email !== currentUser.email) {
            // Verificar se novo email já existe
            const existingUser = await prisma.user.findUnique({
                where: { email }
            })
            if (existingUser) {
                return NextResponse.json({ error: "Email já cadastrado" }, { status: 400 })
            }
            updateData.email = email
        }
        if (password) {
            updateData.password = await bcrypt.hash(password, 12)
        }
        if (ra !== undefined) {
            if (ra && ra !== currentUser.ra) {
                // Verificar se novo RA já existe
                const existingRA = await prisma.user.findFirst({
                    where: { ra }
                })
                if (existingRA) {
                    return NextResponse.json({ error: "RA já cadastrado" }, { status: 400 })
                }
            }
            updateData.ra = ra || null
        }
        if (course !== undefined) updateData.course = course || null
        // role is handled via roleId mapping below; do not persist UI slug directly
        if (status) updateData.status = status

        // Buscar novo role se roleId ou role for fornecido
        let newRoleData = null
        if (roleId && roleId !== currentUser.roleId) {
            newRoleData = await prisma.role.findUnique({
                where: { id: roleId }
            })
            updateData.roleId = newRoleData ? newRoleData.id : null
        } else if (role && roleNameToSlug(currentUser.role?.name) !== role) {
            const roleName = roleSlugToName(role)
            newRoleData = roleName
                ? await prisma.role.findFirst({ where: { name: roleName } })
                : null
            updateData.roleId = newRoleData ? newRoleData.id : null
        }

        // Atualizar usuário
        const updated = await prisma.user.update({
            where: { id: params.id },
            data: updateData,
            include: {
                role: true
            }
        })

        // Formatar resposta
        const formattedUser = {
            id: updated.id,
            name: updated.name,
            email: updated.email,
            ra: updated.ra,
            course: updated.course,
            status: updated.status,
            emailVerified: updated.emailVerified,
            createdAt: updated.createdAt,
            updatedAt: updated.updatedAt,
            role: roleNameToSlug(updated.role?.name)
        }

        return NextResponse.json(formattedUser)
    } catch (error) {
        console.error("[USERS_ID][PATCH]", error)
        return NextResponse.json({ error: "Erro ao atualizar usuário" }, { status: 500 })
    }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
    try {
        // Buscar usuário para decrementar contador do role
        const user = await prisma.user.findUnique({
            where: { id: params.id },
            include: {
                role: true
            }
        })

        if (!user) {
            return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 })
        }

        // Remover usuário
        await prisma.user.delete({ where: { id: params.id } })

        return NextResponse.json({ ok: true })
    } catch (error) {
        console.error("[USERS_ID][DELETE]", error)
        return NextResponse.json({ error: "Erro ao remover usuário" }, { status: 500 })
    }
}
