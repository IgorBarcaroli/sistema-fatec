import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET() {
    try {
        const roles = await prisma.role.findMany({
            orderBy: { createdAt: "desc" }
        })
        return NextResponse.json(roles)
    } catch (error) {
        console.error("[ROLES][GET]", error)
        return NextResponse.json({ error: "Erro ao listar cargos" }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, description, status = "ativo" } = body

        if (!name || !description) {
            return NextResponse.json({ error: "Campos obrigatórios: name, description" }, { status: 400 })
        }

        const created = await prisma.role.create({
            data: { name, description, status }
        })
        return NextResponse.json(created, { status: 201 })
    } catch (error) {
        console.error("[ROLES][POST]", error)
        return NextResponse.json({ error: "Erro ao criar cargo" }, { status: 500 })
    }
}
