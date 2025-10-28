import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET(_req: Request, { params }: { params: { id: string } }) {
    try {
        const permission = await prisma.permission.findUnique({ where: { id: params.id } })
        if (!permission) return NextResponse.json({ error: "Permissão não encontrada" }, { status: 404 })
        return NextResponse.json(permission)
    } catch (error) {
        console.error("[PERMISSIONS_ID][GET]", error)
        return NextResponse.json({ error: "Erro ao buscar permissão" }, { status: 500 })
    }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
    try {
        const body = await request.json()
        const { name, description, category, roles, status } = body

        const updated = await prisma.permission.update({
            where: { id: params.id },
            data: { name, description, category, roles, status }
        })
        return NextResponse.json(updated)
    } catch (error) {
        console.error("[PERMISSIONS_ID][PATCH]", error)
        return NextResponse.json({ error: "Erro ao atualizar permissão" }, { status: 500 })
    }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
    try {
        await prisma.permission.delete({ where: { id: params.id } })
        return NextResponse.json({ ok: true })
    } catch (error) {
        console.error("[PERMISSIONS_ID][DELETE]", error)
        return NextResponse.json({ error: "Erro ao remover permissão" }, { status: 500 })
    }
}
