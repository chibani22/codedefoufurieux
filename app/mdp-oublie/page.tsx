"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function MotDePasseOubliePage() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logooo-ljUR876GY9o6aE0lRNfqJxcAfcorzc.png"
            alt="PASSERELLE"
            className="h-12 mx-auto mb-4"
          />
          <h1 className="text-3xl font-bold">PASSERELLE</h1>
        </div>

        <Card className="border-border">
          <CardHeader className="bg-card/50">
            <CardTitle className="text-2xl text-center">Mot de passe oublié?</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <p className="text-muted-foreground text-sm">
                  Entrez votre adresse e-mail et nous vous enverrons les instructions pour réinitialiser votre mot de
                  passe.
                </p>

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

                <Button type="submit" className="w-full gradient-accent-button text-white border-0">
                  Envoyer les instructions
                </Button>
              </form>
            ) : (
              <div className="space-y-4 text-center">
                <div className="w-16 h-16 rounded-full gradient-accent flex items-center justify-center mx-auto text-white text-2xl">
                  ✓
                </div>
                <h3 className="text-lg font-bold">Vérifiez votre e-mail</h3>
                <p className="text-muted-foreground text-sm">
                  Nous avons envoyé les instructions de réinitialisation de mot de passe à <strong>{email}</strong>
                </p>
                <p className="text-xs text-muted-foreground">
                  Les instructions devraient arriver dans quelques minutes. N'oubliez pas de vérifier votre dossier
                  spam.
                </p>
              </div>
            )}

            <div className="text-center text-sm text-muted-foreground">
              <Link href="/connexion" className="text-primary hover:underline font-bold">
                Retour à la connexion
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
