"use client"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

interface MobileMenuToggleProps {
  onOpen: () => void
  onClose: () => void
  isOpen: boolean
}

export function MobileMenuToggle({ onOpen, onClose, isOpen }: MobileMenuToggleProps) {
  return (
    <Button variant="ghost" size="icon" onClick={isOpen ? onClose : onOpen} className="md:hidden">
      {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
    </Button>
  )
}
