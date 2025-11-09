// -----------------------------------------------------------------
// FICHIER MODIFIÉ : app/connexion/page.jsx
// -----------------------------------------------------------------
"use client"

import type React from "react"
import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

// <-- MODIFICATION 1 : Importer notre client Supabase
import { supabase } from "@/lib/supabaseClient"

export default function ConnexionPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  // <-- MODIFICATION 2 : Ajouter un état pour les messages d'erreur
  const [message, setMessage] = useState("")

  // <-- MODIFICATION 3 : Transformer la fonction en "async" pour attendre Supabase
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage("")
    setLoading(true)

    // <-- MODIFICATION 4 : Remplacer l'ancienne logique "setTimeout" par l'appel Supabase
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    })

    if (error) {
      setLoading(false) // On arrête le chargement en cas d'erreur
      setMessage(`Erreur : ${error.message}`) // Affiche "Invalid login credentials." etc.
    } else {
      // Connexion réussie, Supabase gère la session
      // On redirige vers la page des formations
      router.push("/formations/python")
    }
  }

  // <-- MODIFICATION 5 (BONUS) : Gérer les connexions Google / GitHub
  const handleOAuthLogin = async (provider: 'google' | 'github') => {
    setMessage("")
    const { error } = await supabase.auth.signInWithOAuth({
      provider: provider,
      // Vous pouvez ajouter des options, comme l'URL de redirection
      // options: {
      //   redirectTo: `${window.location.origin}/auth/callback`
      // }
    })
    if (error) {
      setMessage(`Erreur : ${error.message}`)
    }
    // Supabase s'occupe de la redirection vers Google/GitHub
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logooo-ljUR876GY9o6aE0lRNfqJxcAfcorzc.png"
            alt="PASSERELLE"
            className="h-12 mx-auto mb-4 opacity-90"
          />
          <h1 className="text-3xl font-bold">PASSERELLE</h1>
        </div>

        <Card className="border-border">
          <CardHeader className="bg-card/50">
            <CardTitle className="text-2xl text-center">Connectez-vous</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* ... (Les inputs Email et Mot de passe ne changent pas) ... */}
              <div>
                <label className="block text-sm font-medium mb-2">Adresse e-mail</label>
                <Input
                  type="email"
                  placeholder="votre@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-input border-border"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Mot de passe</label>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-input border-border"
                  required
                />
              </div>

              {/* <-- MODIFICATION 6 : Afficher le message d'erreur --> */}
              {message && (
                <p className="text-sm text-center text-red-500">
                  {message}
                </p>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full gradient-accent-button text-white border-0 disabled:opacity-70"
              >
                {loading ? "Connexion..." : "Se connecter"}
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-card text-muted-foreground">ou</span>
              </div>
            </div>

            <div className="space-y-3">
              {/* <-- MODIFICATION 7 : Connecter les boutons Google/GitHub --> */}
              <Button
                variant="outline"
                className="w-full gap-2 bg-transparent"
                onClick={() => handleOAuthLogin('google')} // Appel de la fonction
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">{/* ... */}</svg>
                Continuer avec Google
              </Button>
              <Button
                variant="outline"
                className="w-full gap-2 bg-transparent"
                onClick={() => handleOAuthLogin('github')} // Appel de la fonction
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">{/* ... */}</svg>
                Continuer avec GitHub
              </Button>
            </div>

            <div className="text-center text-sm text-muted-foreground">
              Pas de compte?{" "}
              <Link href="/inscription" className="text-primary hover:underline font-bold">
                S'inscrire
              </Link>
            </div>

            <Link href="/mdp-oublie" className="block text-center text-sm text-primary hover:underline">
              Mot de passe oublié?
            </Link>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-8">
          {/* Note de démo mise à jour */}
          Connectez-vous avec vos identifiants de test.
        </p>
      </div>
    </div>
  )
}