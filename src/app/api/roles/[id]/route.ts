import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET(_req: Request, { params }: { params: { id: string } }) {
    try {
        const role = await prisma.role.findUnique({ where: { id: params.id } })
        if (!role) return NextResponse.json({ error: "Cargo não encontrado" }, { status: 404 })
        return NextResponse.json(role)
    } catch (error) {
        console.error("[ROLES_ID][GET]", error)
        return NextResponse.json({ error: "Erro ao buscar cargo" }, { status: 500 })
    }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
    try {
        const body = await request.json()
        const { name, description, status } = body

        const updated = await prisma.role.update({
            where: { id: params.id },
            data: { name, description, status }
        })
        return NextResponse.json(updated)
    } catch (error) {
        console.error("[ROLES_ID][PATCH]", error)
        return NextResponse.json({ error: "Erro ao atualizar cargo" }, { status: 500 })
    }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
    try {
        await prisma.role.delete({ where: { id: params.id } })
        return NextResponse.json({ ok: true })
    } catch (error) {
        console.error("[ROLES_ID][DELETE]", error)
        return NextResponse.json({ error: "Erro ao remover cargo" }, { status: 500 })
    }
}
