import Link from 'next/link';
import { ArrowLeft, Terminal, MessageSquare, FolderKanban, Sliders, Download } from 'lucide-react';

export const metadata = {
  title: 'Documentación — Umma Arquitecta',
  alternates: { canonical: 'https://lagrancolinaarquitectos.com/Umma_Arquitecta/documentacion/' },
};

export default function UmmaDocumentacionPage() {
  const tabs = [
    { icon: MessageSquare, name: '1. Chat Umma', desc: 'Comandos /ArqDig, /ProgMaster, /Plan, /loop, /DiseIndustrial, /ArqObra y /Mark para modelado en mm.' },
    { icon: Terminal, name: '2. Editor 3D', desc: 'Revisión de script Python, validador AST, confirmación de seguridad y edición de PARAMS a 0 tokens.' },
    { icon: FolderKanban, name: '3. Biblioteca', desc: 'Guardado versionado en disco local, etiquetas y recarga rápida de piezas.' },
    { icon: Sliders, name: '4. Configuración', desc: 'Selección de modo Local o Remoto (Gemini, ChatGPT, Claude, DeepSeek, Kimi, OpenRouter) y claves DPAPI.' },
    { icon: Download, name: '5. Exportar', desc: 'Exportación verificada en mm a OBJ, STL, 3MF, DXF, FBX/glTF (Blender) y F3Z/STEP (Fusion).' },
  ];

  return (
    <section className="mx-auto max-w-5xl px-5 py-28 sm:px-10">
      <nav aria-label="Migas de pan" className="mb-6 flex items-center gap-2 text-xs text-[var(--text-muted)]">
        <Link href="/Umma_Arquitecta/" className="inline-flex items-center gap-1 text-[var(--accent-gold)] hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Umma Arquitecta
        </Link>
        <span>/</span>
        <span>Documentación</span>
      </nav>
      <h1 className="gca-font-display text-4xl sm:text-5xl">DOCUMENTACIÓN OFICIAL</h1>
      <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)]">
        Guía técnica por pestaña y comandos de Umma Arquitecta (GCA) para Blender 4.2 LTS y Autodesk Fusion.
      </p>
      <div className="mt-8 space-y-4">
        {tabs.map((t) => {
          const Icon = t.icon;
          return (
            <div key={t.name} className="rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-surface)] p-6">
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-[var(--accent-gold)]" />
                <h2 className="text-lg font-bold">{t.name}</h2>
              </div>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{t.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
