"use client"

import { useEffect, useState } from "react"

export interface Course {
    id: string
    name: string
    code: string
    duration: string
    students: number
    coordinator: string
    status: string
    createdAt: string
    updatedAt: string
}

export interface CreateCourseData {
    name: string
    code: string
    duration: string
    students: number
    coordinator: string
    status: string
}
export interface UpdateCourseData {
    name?: string
    code?: string
    duration?: string
    students?: number
    coordinator?: string
    status?: string
}

export function useCourses() {
    const [courses, setCourses] = useState<Course[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    const fetchCourses = async () => {
        try {
            setLoading(true)
            setError(null)
            const res = await fetch("/api/courses")
            if (!res.ok) throw new Error("Erro ao carregar cursos")
            const data = await res.json()
            setCourses(data)
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro ao carregar cursos")
        } finally {
            setLoading(false)
        }
    }
    const createCourse = async (data: CreateCourseData) => {
        try {
            setError(null)
            const res = await fetch("/api/courses", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            })
            if (!res.ok) throw new Error("Erro ao criar curso")
            await fetchCourses() // Refresh data
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro ao criar curso")
        }
    }
    const updateCourse = async (id: string, data: UpdateCourseData) => {
        try {
            setError(null)
            const res = await fetch(`/api/courses/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            })
            if (!res.ok) throw new Error("Erro ao atualizar curso")
            await fetchCourses() // Refresh data
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro ao atualizar curso")
        }
    }
    const deleteCourse = async (id: string) => {
        try {
            setError(null)
            const res = await fetch(`/api/courses/${id}`, {
                method: "DELETE"
            })
            if (!res.ok) throw new Error("Erro ao excluir curso")
            await fetchCourses() // Refresh data
        } catch (err) {
            setError(err instanceof Error ? err.message : "Erro ao excluir curso")
        }
    }

    useEffect(() => {
        fetchCourses()
    }, [])

    return { courses, loading, error, fetchCourses, createCourse, updateCourse, deleteCourse }
}
