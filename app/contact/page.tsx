"use client"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-5xl font-bold mb-6">Nous Contacter</h1>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">Vos Questions</h2>
            <p className="text-muted-foreground mb-6">
              Vous avez des questions sur PASSERELLE? Nous sommes là pour vous aider!
            </p>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Nom</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground"
                  placeholder="Votre nom"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground"
                  placeholder="votre@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  className="w-full px-4 py-2 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground"
                  placeholder="Votre message..."
                  rows={4}
                ></textarea>
              </div>
              <Button className="w-full gradient-accent-button text-white border-0">Envoyer</Button>
            </form>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Informations</h2>
            <div className="space-y-6">
              <Card className="border-border bg-card/50">
                <CardHeader>
                  <CardTitle className="text-lg">Email</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">contact@passerelle.fr</CardContent>
              </Card>
              <Card className="border-border bg-card/50">
                <CardHeader>
                  <CardTitle className="text-lg">Adresse</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">France</CardContent>
              </Card>
              <Card className="border-border bg-card/50">
                <CardHeader>
                  <CardTitle className="text-lg">Réseaux Sociaux</CardTitle>
                </CardHeader>
                <CardContent className="flex gap-4">
                  <a href="#" className="text-primary hover:text-accent transition">
                    Twitter
                  </a>
                  <a href="#" className="text-primary hover:text-accent transition">
                    LinkedIn
                  </a>
                  <a href="#" className="text-primary hover:text-accent transition">
                    GitHub
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
