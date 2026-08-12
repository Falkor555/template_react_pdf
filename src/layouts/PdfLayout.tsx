/**
 * @file layouts/PdfLayout.tsx
 * @description Layout de démonstration du moteur PDF.
 *
 * Ce fichier est le point d'entrée du document PDF. Il compose les pages
 * et les sections dans l'ordre souhaité.
 *
 * ─────────────────────────────────────────────────────────────────────────
 * POUR VOTRE PROJET :
 *
 * Remplacez ce fichier entièrement par votre propre layout.
 * Créez autant de <Page> que nécessaire et importez vos propres sections.
 *
 * Exemple :
 *
 *   import { MaCoverSection }    from '../components/sections/cover/CoverSection'
 *   import { MonChapitreSection } from '../components/sections/chapter1/Chapter1Section'
 *
 *   export function PdfLayout() {
 *     return (
 *       <Document title="Mon document" author="Moi">
 *         <Page size="A4" style={styles.page}>
 *           <MaCoverSection />
 *           <PageFooter />
 *         </Page>
 *         <Page size="A4" style={styles.page}>
 *           <MonChapitreSection />
 *           <PageFooter />
 *         </Page>
 *       </Document>
 *     )
 *   }
 * ─────────────────────────────────────────────────────────────────────────
 */
import { Document, Page } from '../shims/react-pdf'
import { usePdfSources } from '../context/PdfSourceContext'
import { PageFooter } from '../components/shared/PageFooter'
import { SampleTextSection } from '../demo/sections/SampleTextSection'
import { SampleRichSection } from '../demo/sections/SampleRichSection'
import { SampleCodeSection } from '../demo/sections/SampleCodeSection'
import { layoutStyles as layout } from '../styles/layout'
import { Text } from '../shims/react-pdf'
import { typographyStyles as typo } from '../styles/typography'
import type { DemoSources } from '../demo/DemoSources'

/**
 * Layout de démonstration — 4 pages :
 * - Page 1 : Couverture
 * - Page 2 : Section texte (ProseContent)
 * - Page 3 : Section riche (RichParagraph)
 * - Page 4 : Section code (CodeExcerpt)
 */
export function PdfLayout() {
  const { textSection } = usePdfSources<DemoSources>()

  return (
    <Document
      title="PDF Engine — Démonstration"
      author="PDF Engine"
      subject="Moteur d'édition PDF modulable"
    >
      {/* ── Page 1 : Couverture ─────────────────────────────────────────── */}
      <Page size="A4" style={layout.page}>
        {/* Espace avant le titre (centrage vertical approximatif) */}
        <Text style={{ ...typo.documentTitle, marginTop: 180 }}>
          PDF Engine
        </Text>
        <Text style={typo.documentSubtitle}>
          Moteur d'édition PDF modulable
        </Text>
        <Text style={{ ...typo.paragraphLead, textAlign: 'center', marginTop: 32 }}>
          Ce document est généré par le moteur PDF Engine.{'\n'}
          Il démontre l'ensemble des composants partagés disponibles.
        </Text>

        {/* Informations du document démo */}
        <Text style={{ ...typo.label, textAlign: 'center', marginTop: 48 }}>
          {textSection.chapterTitle} · {textSection.sectionTitle}
        </Text>

        <PageFooter />
      </Page>

      {/* ── Page 2 : ProseContent (paragraphes + listes) ────────────────── */}
      <Page size="A4" style={layout.page}>
        <SampleTextSection />
        <PageFooter />
      </Page>

      {/* ── Page 3 : RichParagraph (segments bold/italic/color) ──────────── */}
      <Page size="A4" style={layout.page}>
        <SampleRichSection />
        <PageFooter />
      </Page>

      {/* ── Page 4 : CodeExcerpt (bloc de code) ─────────────────────────── */}
      <Page size="A4" style={layout.page}>
        <SampleCodeSection />
        <PageFooter />
      </Page>
    </Document>
  )
}
