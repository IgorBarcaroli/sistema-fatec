import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET() {
    try {
        const permissions = await prisma.permission.findMany({
            orderBy: { createdAt: "desc" }
        })
        return NextResponse.json(permissions)
    } catch (error) {
        console.error("[PERMISSIONS][GET]", error)
        return NextResponse.json({ error: "Erro ao listar permissões" }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, description, category, roles = [], status = "ativo" } = body

        if (!name || !description || !category) {
            return NextResponse.json({ error: "Campos obrigatórios: name, description, category" }, { status: 400 })
        }

        const created = await prisma.permission.create({
            data: { name, description, category, roles, status }
        })
        return NextResponse.json(created, { status: 201 })
    } catch (error) {
        console.error("[PERMISSIONS][POST]", error)
        return NextResponse.json({ error: "Erro ao criar permissão" }, { status: 500 })
    }
}
