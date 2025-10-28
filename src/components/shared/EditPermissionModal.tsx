"use client"

import { UpdatePermissionData } from "@/hooks/usePermissions"
import { useEffect, useState } from "react"

interface EditPermissionModalProps {
    permission: any
    onClose: () => void
    onSubmit: (data: UpdatePermissionData) => Promise<void>
    categories: string[]
    roles: string[]
    getRoleLabel: (role: string) => string
}

export default function EditPermissionModal({ 
    permission,
    onClose, 
    onSubmit, 
    categories, 
    roles, 
    getRoleLabel 
}: EditPermissionModalProps) {
    const [formData, setFormData] = useState<UpdatePermissionData>({
        name: "",
        description: "",
        category: "",
        roles: [],
        status: "ativo"
    })
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        if (permission) {
            setFormData({
                name: permission.name,
                description: permission.description,
                category: permission.category,
                roles: permission.roles,
                status: permission.status
            })
        }
    }, [permission])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!formData.name || !formData.description || !formData.category) {
            return
        }

        setLoading(true)
        try {
            await onSubmit(formData)
        } finally {
            setLoading(false)
        }
    }

    const handleRoleChange = (role: string, checked: boolean) => {
        setFormData(prev => ({
            ...prev,
            roles: checked 
                ? [...(prev.roles || []), role]
                : (prev.roles || []).filter((r: string) => r !== role)
        }))
    }

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Editar Permissão</h3>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Nome da Permissão *
                        </label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Ex: Gerenciar Usuários"
                            required
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Descrição *
                        </label>
                        <textarea
                            value={formData.description}
                            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            rows={3}
                            placeholder="Descreva o que esta permissão permite fazer"
                            required
                        />
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Categoria *
                        </label>
                        <select 
                            value={formData.category}
                            onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            required
                        >
                            <option value="">Selecione a categoria</option>
                            {categories.map(category => (
                                <option key={category} value={category}>{category}</option>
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
                        </select>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Níveis de Acesso
                        </label>
                        <div className="space-y-2">
                            {roles.map((role) => (
                                <label key={role} className="flex items-center">
                                    <input
                                        type="checkbox"
                                        checked={formData.roles?.includes(role) || false}
                                        onChange={(e) => handleRoleChange(role, e.target.checked)}
                                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    <span className="ml-2 text-sm text-slate-700">
                                        {getRoleLabel(role)}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>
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
                        disabled={loading || !formData.name || !formData.description || !formData.category}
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

