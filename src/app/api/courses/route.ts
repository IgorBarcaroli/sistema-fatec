import prisma from "@/lib/prisma"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET() {
    try {
        const cursos = await prisma.course.findMany({
            orderBy: { createdAt: "desc" }
        })

        // Buscar todos os usuários alunos ativos
        const alunosAtivos = await prisma.user.findMany({
            where: {
                status: "ativo",
                role: {
                    name: "Aluno"
                }
            },
            select: {
                course: true
            }
        })

        // Contar alunos por curso
        const contagemPorCurso = alunosAtivos.reduce((acc, aluno) => {
            if (aluno.course) {
                acc[aluno.course] = (acc[aluno.course] || 0) + 1
            }
            return acc
        }, {} as Record<string, number>)

        // Para cada curso, usar a contagem real ou 0
        const cursosComAlunos = cursos.map(curso => ({
            ...curso,
            students: contagemPorCurso[curso.name] || 0
        }))

        return NextResponse.json(cursosComAlunos)
    } catch (error) {
        console.error("[CURSOS][GET]", error)
        return NextResponse.json({ error: "Erro ao listar cursos" }, { status: 500 })
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, code, duration, students = 0, coordinator, status = "ativo" } = body

        if (!name || !code || !duration || !coordinator) {
            return NextResponse.json({ error: "Campos obrigatórios: name, code, duration, coordinator" }, { status: 400 })
        }

        const created = await prisma.course.create({
            data: { name, code, duration, students, coordinator, status }
        })
        return NextResponse.json(created, { status: 201 })
    } catch (error) {
        console.error("[CURSOS][POST]", error)
        return NextResponse.json({ error: "Erro ao criar curso" }, { status: 500 })
    }
}


