import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET(_req: Request, { params }: { params: { id: string } }) {
    try {
        const curso = await prisma.course.findUnique({ where: { id: params.id } })
        if (!curso) return NextResponse.json({ error: "Curso não encontrado" }, { status: 404 })
        return NextResponse.json(curso)
    } catch (error) {
        console.error("[CURSOS_ID][GET]", error)
        return NextResponse.json({ error: "Erro ao buscar curso" }, { status: 500 })
    }
}

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
    try {
        const body = await request.json()
        const { name, code, duration, students, coordinator, status } = body

        const updated = await prisma.course.update({
            where: { id: params.id },
            data: { name, code, duration, students, coordinator, status }
        })
        return NextResponse.json(updated)
    } catch (error) {
        console.error("[CURSOS_ID][PATCH]", error)
        return NextResponse.json({ error: "Erro ao atualizar curso" }, { status: 500 })
    }
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
    try {
        await prisma.course.delete({ where: { id: params.id } })
        return NextResponse.json({ ok: true })
    } catch (error) {
        console.error("[CURSOS_ID][DELETE]", error)
        return NextResponse.json({ error: "Erro ao remover curso" }, { status: 500 })
    }
}


