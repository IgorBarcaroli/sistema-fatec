"use client"

import Link from "next/link"
import { Mail, Phone, MapPin, GraduationCap } from "lucide-react"

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-white mt-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid md:grid-cols-4 gap-8">
                    {/* Logo e Descrição */}
                    <div className="md:col-span-2">
                        <div className="flex items-center mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center mr-3">
                                <span className="text-white font-bold text-lg">F</span>
                            </div>
                            <span className="text-xl font-bold">FATEC - Sistema de Estágio</span>
                        </div>
                        <p className="text-slate-300 text-sm mb-4 max-w-md">
                            Sistema integrado para gerenciamento de estágios supervisionados e equivalências da Faculdade de Tecnologia.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="/login" className="text-blue-400 hover:text-blue-300 text-sm">
                                Acessar Sistema
                            </Link>
                            <Link href="/suporte" className="text-blue-400 hover:text-blue-300 text-sm">
                                Suporte
                            </Link>
                        </div>
                    </div>

                    {/* Links Rápidos */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/login" className="text-slate-300 hover:text-white text-sm transition-colors">
                                    Login
                                </Link>
                            </li>
                            <li>
                                <Link href="/cadastro" className="text-slate-300 hover:text-white text-sm transition-colors">
                                    Cadastro
                                </Link>
                            </li>
                            <li>
                                <Link href="/suporte" className="text-slate-300 hover:text-white text-sm transition-colors">
                                    Suporte Técnico
                                </Link>
                            </li>
                        </ul>
                    </div>
                    

                    {/* Contato */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Contato</h3>
                        <div className="space-y-3">
                            <div className="flex items-center">
                                <Mail className="w-4 h-4 text-blue-400 mr-2" />
                                <span className="text-slate-300 text-sm">estagio@fatec.sp.gov.br</span>
                            </div>
                            <div className="flex items-center">
                                <Phone className="w-4 h-4 text-blue-400 mr-2" />
                                <span className="text-slate-300 text-sm">(16) 99999-9999</span>
                            </div>
                            <div className="flex items-center">
                                <MapPin className="w-4 h-4 text-blue-400 mr-2" />
                                <span className="text-slate-300 text-sm">FATEC - Franca</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-slate-700 mt-8 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="flex items-center mb-4 md:mb-0">
                            <GraduationCap className="w-5 h-5 text-blue-400 mr-2" />
                            <span className="text-slate-300 text-sm">
                                &copy; {new Date().getFullYear()} FATEC - Faculdade de Tecnologia. Todos os direitos reservados - Feito por Igor Barcaroli.
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-slate-400 text-sm">
                            <Link href="/politica-privacidade" className="hover:text-white transition-colors">
                                Política de Privacidade
                            </Link>
                            <Link href="/politica-cookies" className="hover:text-white transition-colors">
                                Cookies
                            </Link>
                            <Link href="/termos-uso" className="hover:text-white transition-colors">
                                Termos de Uso
                            </Link>
                            <span className="text-slate-500">|</span>
                            <span>Sistema de Controle de Estágio v1.0</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
