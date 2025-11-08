"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"

export default function InscriptionPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password === formData.confirmPassword && formData.acceptTerms) {
      setLoading(true)
      setTimeout(() => {
        if (typeof window !== "undefined") {
          sessionStorage.setItem("isLoggedIn", "true")
          sessionStorage.setItem("userEmail", formData.email)
        }
        router.push("/formations/python")
      }, 500)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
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
            <CardTitle className="text-2xl text-center">Créer un compte</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nom complet</label>
                <Input
                  type="text"
                  name="nom"
                  placeholder="Jean Dupont"
                  value={formData.nom}
                  onChange={handleChange}
                  className="bg-input border-border"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Adresse e-mail</label>
                <Input
                  type="email"
                  name="email"
                  placeholder="votre@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="bg-input border-border"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Mot de passe</label>
                <Input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  className="bg-input border-border"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Confirmer le mot de passe</label>
                <Input
                  type="password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="bg-input border-border"
                  required
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="terms"
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, acceptTerms: checked as boolean }))}
                />
                <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                  J'accepte les conditions d'utilisation et la politique de confidentialité
                </label>
              </div>

              <Button
                type="submit"
                disabled={!formData.acceptTerms || formData.password !== formData.confirmPassword || loading}
                className="w-full gradient-accent-button text-white border-0 disabled:opacity-50"
              >
                {loading ? "Inscription..." : "S'inscrire"}
              </Button>
            </form>

            <div className="text-center text-sm text-muted-foreground">
              Vous avez déjà un compte?{" "}
              <Link href="/connexion" className="text-primary hover:underline font-bold">
                Se connecter
              </Link>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-8">
          Démo: Remplissez tous les champs pour créer un compte
        </p>
      </div>
    </div>
  )
}
