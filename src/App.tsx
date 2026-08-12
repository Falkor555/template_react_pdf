/**
 * @file App.tsx
 * @description Application shell du moteur PDF.
 *
 * Orchestre la génération et l'affichage du PDF de démonstration.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * POUR VOTRE PROJET :
 *
 * Adaptez ce fichier pour :
 * 1. Importer votre PdfLayout personnalisé
 * 2. Définir votre renderFn avec vos propres sources
 * 3. Personnaliser le nom du fichier téléchargé
 * 4. Ajuster l'interface (header, sidebar, etc.)
 * ─────────────────────────────────────────────────────────────────────────
 */
import { useCallback, useState } from 'react'
import { pdf } from './shims/react-pdf'
import { PDFDownloadLink } from './shims/react-pdf'
import { PdfSourceProvider } from './context/PdfSourceContext'
import { PdfLayout } from './layouts/PdfLayout'
import { PdfPreview } from './components/preview/PdfPreview'
import { defaultDemoSources } from './demo/DemoSources'
import type { PdfRenderFn } from './hooks/useGeneratedPdf'
import './App.css'

/**
 * Fonction de rendu du PDF de démonstration.
 *
 * Recharge les sources à chaque révision (cache-busting) et
 * génère le blob via @react-pdf/renderer.
 *
 * Dans votre projet, remplacez cette fonction par la vôtre en utilisant
 * `createSourceLoader` et votre propre `PdfLayout`.
 */
const demoRenderFn: PdfRenderFn = async (revision: number) => {
  // En production, utiliser createSourceLoader pour le cache-busting HMR.
  // Ici on utilise les sources statiques pour simplifier la démo.
  const sources = { ...defaultDemoSources, _revision: revision }

  return pdf(
    <PdfSourceProvider sources={sources}>
      <PdfLayout key={revision} />
    </PdfSourceProvider>,
  ).toBlob()
}

/**
 * App shell — header + viewer PDF.
 */
function App() {
  const [pdfRevision, setPdfRevision] = useState(0)

  const bumpRevision = useCallback(() => {
    setPdfRevision((rev) => rev + 1)
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__brand">
          <div className="app-header__logo">P</div>
          <span className="app-header__title">PDF Engine</span>
        </div>
        <span className="app-header__subtitle">Moteur d'édition PDF modulable</span>
        <div className="app-header__spacer" />

        <div className="header-actions">
          <button
            id="btn-refresh"
            type="button"
            className="refresh-btn"
            onClick={bumpRevision}
            title="Régénérer le PDF"
          >
            ↺ Actualiser
          </button>

          <PDFDownloadLink
            id="btn-download"
            document={
              <PdfSourceProvider sources={defaultDemoSources}>
                <PdfLayout />
              </PdfSourceProvider>
            }
            fileName="pdf-engine-demo.pdf"
            className="download-btn"
          >
            {({ loading }) => (loading ? 'Génération…' : '↓ Télécharger')}
          </PDFDownloadLink>
        </div>
      </header>

      <main className="preview">
        <PdfPreview revision={pdfRevision} renderFn={demoRenderFn} />
      </main>
    </div>
  )
}

export default App
