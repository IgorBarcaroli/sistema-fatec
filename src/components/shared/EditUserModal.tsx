"use client"

import { UpdateUserData } from "@/hooks/useUsers"
import { useEffect, useState } from "react"

interface EditUserModalProps {
    user: any
    onClose: () => void
    onSubmit: (data: UpdateUserData) => Promise<void>
    roles: Array<{ value: string; label: string }>
    courses: string[]
}

export default function EditUserModal({ 
    user,
    onClose, 
    onSubmit, 
    roles, 
    courses 
}: EditUserModalProps) {
    const [formData, setFormData] = useState<UpdateUserData>({
        name: "",
        email: "",
        ra: "",
        course: "",
        role: "aluno",
        status: "ativo"
    })
    const [loading, setLoading] = useState(false)
    const [showPasswordField, setShowPasswordField] = useState(false)

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name,
                email: user.email,
                ra: user.ra || "",
                course: user.course || "",
                role: user.role,
                status: user.status
            })
        }
    }, [user])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!formData.name || !formData.email || !formData.role) {
            return
        }

        // Validação adicional: curso obrigatório para coordenadores
        if (formData.role === "coordenador" && !formData.course) {
            return
        }

        setLoading(true)
        try {
            await onSubmit(formData)
        } finally {
            setLoading(false)
        }
    }

    const handleRoleChange = (role: string) => {
        setFormData(prev => ({
            ...prev,
            role,
            // Limpar RA se não for aluno, mas manter curso para coordenadores
            ra: role === "aluno" ? prev.ra : "",
            // Limpar curso apenas se não for aluno nem coordenador
            course: (role === "aluno" || role === "coordenador") ? prev.course : ""
        }))
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Editar Usuário</h3>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Nome Completo *
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Digite o nome completo"
                            required
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            E-mail *
                        </label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="usuario@fatec.sp.gov.br"
                            required
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Perfil *
                        </label>
                        <select 
                            value={formData.role}
                            onChange={(e) => handleRoleChange(e.target.value)}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        >
                            {roles.map(role => (
                                <option key={role.value} value={role.value}>{role.label}</option>
                            ))}
                        </select>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Status
                        </label>
                        <select 
                            value={formData.status}
                            onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="ativo">Ativo</option>
                            <option value="inativo">Inativo</option>
                            <option value="suspenso">Suspenso</option>
                        </select>
                    </div>
                    
                    {formData.role === "aluno" && (
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                R.A
                            </label>
                            <input
                                type="text"
                                value={formData.ra}
                                onChange={(e) => setFormData(prev => ({ ...prev, ra: e.target.value }))}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="123456"
                            />
                        </div>
                    )}
                    
                    {(formData.role === "aluno" || formData.role === "coordenador") && (
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Curso {formData.role === "coordenador" && <span className="text-red-500">*</span>}
                            </label>
                            <select 
                                value={formData.course}
                                onChange={(e) => setFormData(prev => ({ ...prev, course: e.target.value }))}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                required={formData.role === "coordenador"}
                            >
                                <option value="">Selecione o curso</option>
                                {courses.map(course => (
                                    <option key={course} value={course}>{course}</option>
                                ))}
                            </select>
                        </div>
                    )}

                    <div>
                        <button
                            type="button"
                            onClick={() => setShowPasswordField(!showPasswordField)}
                            className="text-sm text-blue-600 hover:text-blue-800"
                        >
                            {showPasswordField ? "Cancelar alteração de senha" : "Alterar senha"}
                        </button>
                    </div>

                    {showPasswordField && (
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">
                                Nova Senha
                            </label>
                            <input
                                type="password"
                                onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="Digite a nova senha"
                                minLength={6}
                            />
                        </div>
                    )}
                </form>
                
                <div className="flex space-x-3 mt-6">
                    <button
                        onClick={onClose}
                        disabled={loading}
                        className="flex-1 bg-slate-100 text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 transition-colors disabled:opacity-50"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={loading || !formData.name || !formData.email || !formData.role || (formData.role === "coordenador" && !formData.course)}
                        className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center justify-center"
                    >
                        {loading ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                                Salvando...
                            </>
                        ) : (
                            "Salvar Alterações"
                        )}
                    </button>
                </div>
            </div>
        </div>
    )
}
