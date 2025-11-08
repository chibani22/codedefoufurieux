"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <header className="border-b border-border sticky top-0 z-40 bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logooo-ljUR876GY9o6aE0lRNfqJxcAfcorzc.png"
              alt="PASSERELLE Logo"
              className="h-8 w-auto opacity-90"
            />
            <span className="text-xl font-bold gradient-accent-text">PASSERELLE</span>
          </Link>
          <nav className="hidden md:flex gap-8 items-center">
            <a href="/" className="text-sm hover:text-primary transition">
              Accueil
            </a>
            <a href="/formations" className="text-sm hover:text-primary transition">
              Formations
            </a>
            <a href="/apropos" className="text-sm hover:text-primary transition">
              À propos
            </a>
            <a href="/contact" className="text-sm hover:text-primary transition">
              Contact
            </a>
          </nav>
          <div className="flex gap-2">
            <Link href="/connexion">
              <Button variant="outline" size="sm">
                Connexion
              </Button>
            </Link>
            <Link href="/inscription">
              <Button size="sm" className="gradient-accent-button text-white border-0">
                S'inscrire
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="accueil" className="py-20 md:py-32 bg-gradient-to-b from-background to-card/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-pretty">
                Maîtrisez Python,
                <span className="gradient-accent-text"> Pas à Pas</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">
                Votre PASSERELLE vers le monde de la programmation. Apprenez Python avec des cours interactifs, des
                exercices pratiques et un suivi personnalisé conçus pour les lycéens.
              </p>
              <div className="flex gap-4">
                <Link href="/formations">
                  <Button size="lg" className="gradient-accent-button text-white border-0">
                    Découvrir les Formations
                  </Button>
                </Link>
                <Link href="/formations/python/0">
                  <Button size="lg" variant="outline">
                    Essayer la Démo
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative h-96 md:h-[500px]">
              <div className="w-full h-full bg-gradient-to-br from-primary/20 via-accent/20 to-primary/10 rounded-lg border border-border flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">🐍</div>
                  <p className="text-muted-foreground">Découvrez PASSERELLE aujourd'hui</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Pourquoi Choisir PASSERELLE?</h2>
            <p className="text-lg text-muted-foreground">Des avantages conçus pour votre succès en programmation</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border bg-card/50 hover:bg-card/80 transition">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center text-white font-bold mb-4">
                  📚
                </div>
                <CardTitle>Cours Interactifs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  7 modules complets alignés avec le programme officiel de l'Éducation Nationale
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 hover:bg-card/80 transition">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center text-white font-bold mb-4">
                  ✏️
                </div>
                <CardTitle>Exercices Pratiques</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Quizzes, exercices à trous et projets de synthèse pour maîtriser chaque concept
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 hover:bg-card/80 transition">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center text-white font-bold mb-4">
                  🎯
                </div>
                <CardTitle>Suivi Personnalisé</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Suivez votre progression et revisitez les modules à votre rythme
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 hover:bg-card/80 transition">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center text-white font-bold mb-4">
                  💡
                </div>
                <CardTitle>Pas d'Installation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Accédez immédiatement aux cours directement depuis votre navigateur
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 hover:bg-card/80 transition">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center text-white font-bold mb-4">
                  🔧
                </div>
                <CardTitle>Outils Modernes</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Éditeur de code intégré et validation en temps réel</p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 hover:bg-card/80 transition">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg gradient-accent flex items-center justify-center text-white font-bold mb-4">
                  🌍
                </div>
                <CardTitle>Français 100%</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Contenu pédagogique entièrement en français, facile à comprendre
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section id="cours" className="py-20 md:py-28 bg-card/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Nos Formations</h2>
            <p className="text-lg text-muted-foreground">7 modules complets pour devenir programmeur Python</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <Card className="border-border bg-card overflow-hidden group hover:border-primary/50 transition">
              <CardHeader className="pb-0">
                <div className="h-40 bg-gradient-to-br from-primary/20 to-accent/20 rounded-t-lg flex items-center justify-center mb-4">
                  <span className="text-5xl">🔓</span>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <CardTitle className="mb-2">Module 0: Démo (Gratuit)</CardTitle>
                <CardDescription className="mb-4">
                  Découvrez les bases de la programmation - accessible à tous, aucune inscription requise
                </CardDescription>
                <Link href="/formations/python/0" className="w-full block">
                  <Button className="w-full gradient-accent-button text-white border-0">Accéder à la Démo</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-border bg-card overflow-hidden group hover:border-primary/50 transition">
              <CardHeader className="pb-0">
                <div className="h-40 bg-gradient-to-br from-primary/20 to-accent/20 rounded-t-lg flex items-center justify-center mb-4">
                  <span className="text-5xl">🐍</span>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <CardTitle className="mb-2">Cours Python Complet</CardTitle>
                <CardDescription className="mb-4">
                  7 modules progressifs du niveau débutant au niveau intermédiaire
                </CardDescription>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  <li>✓ Variables et types de données</li>
                  <li>✓ Structures conditionnelles</li>
                  <li>✓ Boucles et itération</li>
                  <li>✓ Fonctions et modules</li>
                  <li>✓ Listes et collections</li>
                </ul>
                <Link href="/formations" className="w-full block">
                  <Button className="w-full gradient-accent-button text-white border-0">Commencer le Cours</Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex flex-col justify-center">
              <h3 className="text-2xl font-bold mb-4">Programme Aligné avec l'Éducation Nationale</h3>
              <p className="text-muted-foreground mb-6">
                Nos cours sont conçus pour couvrir toutes les compétences requises dans les programmes officiels du
                lycée français, notamment en Mathématiques, Sciences Numériques et Technologie (SNT) et Enseignement
                Scientifique.
              </p>
              <div className="space-y-3">
                <div className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <p>
                    <strong>Pensée Algorithmique:</strong> Développez la capacité à décomposer des problèmes complexes
                  </p>
                </div>
                <div className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <p>
                    <strong>Résolution de Problèmes:</strong> Apprenez à coder des solutions pratiques
                  </p>
                </div>
                <div className="flex gap-3">
                  <span className="text-primary font-bold">✓</span>
                  <p>
                    <strong>Compétences Transversales:</strong> Logique, rigueur et créativité
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Témoignages</h2>
            <p className="text-lg text-muted-foreground">Ce que disent les utilisateurs de PASSERELLE</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border bg-card/50">
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4 italic">
                  "PASSERELLE m'a vraiment aidé à comprendre les concepts de programmation. Les exercices pratiques sont
                  excellents!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-accent flex items-center justify-center text-white font-bold">
                    LM
                  </div>
                  <div>
                    <p className="font-bold">L'amont les Cours</p>
                    <p className="text-sm text-muted-foreground">Lycée, Classe de Première</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50">
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4 italic">
                  "Le contenu est parfaitement adapté au programme du lycée. J'ai progressé très rapidement grâce à la
                  clarté des explications."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-accent flex items-center justify-center text-white font-bold">
                    EP
                  </div>
                  <div>
                    <p className="font-bold">Emma P.</p>
                    <p className="text-sm text-muted-foreground">Lycée, Classe de Terminale</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50">
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-4 italic">
                  "Pas besoin d'installer quoi que ce soit, je peux apprendre directement sur le site. Très pratique!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-accent flex items-center justify-center text-white font-bold">
                    SM
                  </div>
                  <div>
                    <p className="font-bold">Simon M.</p>
                    <p className="text-sm text-muted-foreground">Lycée, SNT</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-primary/10 to-accent/10 border-t border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Prêt à Commencer?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Rejoignez des centaines d'étudiants qui apprennent déjà Python avec PASSERELLE
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/inscription">
              <Button size="lg" className="gradient-accent-button text-white border-0">
                S'inscrire Gratuitement
              </Button>
            </Link>
            <Link href="/formations">
              <Button size="lg" variant="outline">
                Explorer les Formations
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <Link href="/" className="flex items-center gap-2 mb-4">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logooo-ljUR876GY9o6aE0lRNfqJxcAfcorzc.png"
                  alt="PASSERELLE Logo"
                  className="h-6 w-auto"
                />
                <span className="font-bold">PASSERELLE</span>
              </Link>
              <p className="text-sm text-muted-foreground">Votre plateforme pour maîtriser Python</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Produit</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/formations" className="hover:text-foreground transition">
                    Formations
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    À propos
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Ressources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Légal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Conditions d'utilisation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Confidentialité
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition">
                    Mentions Légales
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 PASSERELLE. Tous droits réservés. Créé pour les lycéens, par des passionnés d'éducation.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
