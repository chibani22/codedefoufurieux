"use client"
import { Header } from "@/components/header"

export default function AproposPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-5xl font-bold mb-6">À Propos de PASSERELLE</h1>
        <div className="prose prose-invert max-w-none space-y-6">
          <p className="text-lg text-muted-foreground">
            PASSERELLE est une plateforme d'apprentissage du Python conçue spécifiquement pour les lycéens français.
            Notre mission est de rendre la programmation accessible et engageante pour tous.
          </p>
          <h2 className="text-3xl font-bold mt-8">Notre Vision</h2>
          <p className="text-muted-foreground">
            Nous croyons que la programmation est une compétence essentielle au 21e siècle. PASSERELLE offre un parcours
            d'apprentissage structuré et interactif, aligné avec les programmes officiels de l'Éducation Nationale.
          </p>
          <h2 className="text-3xl font-bold mt-8">Nos Valeurs</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li>✓ Accessibilité: Pas d'installation, pas de barrière technique</li>
            <li>✓ Qualité: Contenu aligné avec le programme officiel</li>
            <li>✓ Engagement: Exercices pratiques et projets motivants</li>
            <li>✓ Support: Une communauté d'apprenants et d'éducateurs</li>
          </ul>
        </div>
      </main>
    </div>
  )
}
