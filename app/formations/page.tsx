"use client"
import { Header } from "@/components/header"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function FormationsPage() {
  const isLoggedIn = typeof window !== "undefined" && sessionStorage.getItem("isLoggedIn") === "true"

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-5xl font-bold mb-6">Nos Formations</h1>
        <p className="text-lg text-muted-foreground mb-12">Découvrez tous nos programmes Python conçus pour vous</p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Module 0 - Demo */}
          <Card className="border-border bg-card overflow-hidden group hover:border-primary/50 transition">
            <CardHeader className="pb-0">
              <div className="h-40 bg-gradient-to-br from-primary/20 to-accent/20 rounded-t-lg flex items-center justify-center mb-4">
                <span className="text-5xl">🔓</span>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <CardTitle className="mb-2">Module 0: Démo (Gratuit)</CardTitle>
              <p className="text-sm text-muted-foreground mb-4">
                Découvrez les bases de la programmation - accessible à tous, aucune inscription requise
              </p>
              <Link href="/formations/python/0">
                <Button className="w-full gradient-accent-button text-white border-0">Accéder à la Démo</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Full Course */}
          <Card className="border-border bg-card overflow-hidden group hover:border-primary/50 transition">
            <CardHeader className="pb-0">
              <div className="h-40 bg-gradient-to-br from-primary/20 to-accent/20 rounded-t-lg flex items-center justify-center mb-4">
                <span className="text-5xl">🐍</span>
              </div>
            </CardHeader>
            <CardContent className="pt-6">
              <CardTitle className="mb-2">Cours Python Complet</CardTitle>
              <p className="text-sm text-muted-foreground mb-4">
                7 modules progressifs du niveau débutant au niveau intermédiaire
              </p>
              {!isLoggedIn ? (
                <Link href="/connexion">
                  <Button className="w-full gradient-accent-button text-white border-0">
                    Se connecter pour accéder
                  </Button>
                </Link>
              ) : (
                <Link href="/formations/python">
                  <Button className="w-full gradient-accent-button text-white border-0">Commencer le Cours</Button>
                </Link>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
