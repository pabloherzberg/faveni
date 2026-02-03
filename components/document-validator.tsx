"use client"

import { useState } from "react"
import { Search, Info, Download } from "lucide-react"

type ViewState = "form" | "loading" | "result"

interface DocumentData {
  titular: string
  tipo: string
  dataEmissao: string
  curso: string
  instituicao: string
}

export function DocumentValidator() {
  const [viewState, setViewState] = useState<ViewState>("form")
  const [documento, setDocumento] = useState("049.385.570-02")
  const [chave, setChave] = useState("B005AADF-2EEE401C-DF2E97AA-67C0E315")
  const [documentData, setDocumentData] = useState<DocumentData | null>(null)

  const handleValidar = () => {
    setViewState("loading")
    
    // Simula consulta ao servidor
    setTimeout(() => {
      setDocumentData({
        titular: "CHAIANY GAUTÉRIO PEREIRA",
        tipo: "Certificado de Conclusão de Curso",
        dataEmissao: "02/09/2025 00:00",
        curso: "SAÚDE DA FAMÍLIA",
        instituicao: "Faculdade Venda Nova do Imigrante"
      })
      setViewState("result")
    }, 2000)
  }

  const handleLimpar = () => {
    setDocumento("")
    setChave("")
    setDocumentData(null)
    setViewState("form")
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        {/* Card Principal */}
        <div className="w-full max-w-[900px] border border-[#ddd] rounded-sm overflow-hidden bg-white relative">
          {/* Header Azul */}
          <div className="bg-[#337ab7] text-white py-3 px-4 flex items-center justify-center gap-2">
            <Search className="w-4 h-4" />
            <span className="text-base font-normal">Validação de Documento Digital</span>
          </div>

          {/* Formulário */}
          <div className="p-8 flex flex-col items-center">
            <div className="w-full max-w-[400px] space-y-4">
              {/* Campo Documento de Registro */}
              <div>
                <label className="flex items-center gap-1 text-sm text-[#333] mb-1">
                  <span className="text-[#a94442]">*</span>
                  <span>Documento de Registro</span>
                  <Info className="w-3.5 h-3.5 text-[#337ab7]" />
                </label>
                <input
                  type="text"
                  value={documento}
                  onChange={(e) => setDocumento(e.target.value)}
                  className="w-full h-[34px] px-3 text-sm border border-[#ccc] rounded-sm bg-white text-[#555] focus:border-[#66afe9] focus:outline-none focus:ring-0 focus:shadow-[inset_0_1px_1px_rgba(0,0,0,0.075),0_0_8px_rgba(102,175,233,0.6)]"
                  placeholder="049.385.570-02"
                />
              </div>

              {/* Campo CHAVE */}
              <div>
                <label className="flex items-center gap-1 text-sm text-[#333] mb-1">
                  <span className="text-[#a94442]">*</span>
                  <span>CHAVE:</span>
                </label>
                <input
                  type="text"
                  value={chave}
                  onChange={(e) => setChave(e.target.value)}
                  className="w-full h-[34px] px-3 text-sm border border-[#ccc] rounded-sm bg-white text-[#555] focus:border-[#66afe9] focus:outline-none focus:ring-0 focus:shadow-[inset_0_1px_1px_rgba(0,0,0,0.075),0_0_8px_rgba(102,175,233,0.6)]"
                  placeholder="B005AADF-2EEE401C-DF2E97AA-67C0E315"
                />
              </div>

              {/* Botões */}
              <div className="flex justify-center gap-0 pt-2">
                <button
                  onClick={handleValidar}
                  className="h-[34px] px-4 bg-[#337ab7] text-white text-sm font-normal rounded-l-sm border border-[#2e6da4] hover:bg-[#286090] flex items-center gap-2"
                >
                  <Search className="w-3.5 h-3.5" />
                  Validar
                </button>
                <button
                  onClick={handleLimpar}
                  className="h-[34px] px-4 bg-[#f5f5f5] text-[#333] text-sm font-normal rounded-r-sm border border-[#ccc] border-l-0 hover:bg-[#e6e6e6]"
                >
                  Limpar
                </button>
              </div>
            </div>
          </div>

          {/* Overlay de Loading */}
          {viewState === "loading" && (
            <div className="absolute inset-0 bg-[rgba(68,68,68,0.9)] flex items-center justify-center z-10">
              <p className="text-white text-xl font-medium">Consultando Documento aguarde...</p>
            </div>
          )}
        </div>

        {/* Card de Resultado */}
        {viewState === "result" && documentData && (
          <div className="w-full max-w-[900px] border border-[#337ab7] rounded-sm mt-6 bg-white">
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Titular do Documento */}
                <div>
                  <p className="text-sm font-bold text-[#333]">Titular do Documento:</p>
                  <p className="text-sm text-[#337ab7]">{documentData.titular}</p>
                </div>

                {/* Tipo */}
                <div>
                  <p className="text-sm font-bold text-[#333]">Tipo:</p>
                  <p className="text-sm text-[#333]">{documentData.tipo}</p>
                </div>

                {/* Data de Emissão */}
                <div>
                  <p className="text-sm font-bold text-[#333]">Data de Emissão:</p>
                  <p className="text-sm text-[#337ab7]">{documentData.dataEmissao}</p>
                </div>

                {/* Curso */}
                <div>
                  <p className="text-sm font-bold text-[#333]">Curso:</p>
                  <p className="text-sm text-[#333]">{documentData.curso}</p>
                </div>

                {/* Instituição Responsável */}
                <div className="md:col-span-2">
                  <p className="text-sm font-bold text-[#333]">Instituição Responsável:</p>
                  <p className="text-sm text-[#337ab7]">{documentData.instituicao}</p>
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="flex justify-center gap-2 mt-6">
                <button className="h-[34px] px-4 bg-white text-[#333] text-sm font-normal rounded-sm border border-[#ccc] hover:bg-[#e6e6e6] flex items-center gap-2">
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
                <button className="h-[34px] px-4 bg-[#a94442] text-white text-sm font-normal rounded-sm border border-[#8b3634] hover:bg-[#8b3634] flex items-center gap-2">
                  <Info className="w-3.5 h-3.5" />
                  Analisar Validação
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center">
        <p className="text-sm text-[#777] italic">Grupo Faveni © 2026</p>
      </footer>
    </div>
  )
}
