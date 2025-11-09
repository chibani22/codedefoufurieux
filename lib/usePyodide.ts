// Fichier : lib/utils/usePyodide.ts
import { useState, useEffect } from 'react';

// Interface pour l'objet Pyodide (pour TypeScript)
interface Pyodide {
  runPython: (code: string) => any;
  runPythonAsync: (code: string) => Promise<any>;
  setStdout: (options: { batched: (output: string) => void }) => void;
  setStderr: (options: { batched: (output: string) => void }) => void;
  // Ajoutez d'autres méthodes si nécessaire
}

// État du chargement
let pyodideInstance: Promise<Pyodide> | null = null;
let isLoading = false;

/**
 * Hook personnalisé pour charger Pyodide une seule fois.
 * Gère les états de chargement et retourne l'instance prête.
 */
export function usePyodide() {
  const [isPyodideLoading, setIsPyodideLoading] = useState(true);
  const [pyodide, setPyodide] = useState<Pyodide | null>(null);

  useEffect(() => {
    // Si on est déjà en train de charger, on attend
    if (isLoading && pyodideInstance) {
      pyodideInstance.then(instance => {
        setPyodide(instance);
        setIsPyodideLoading(false);
      });
      return;
    }

    // Si l'instance est déjà prête, on l'utilise
    if (pyodideInstance) {
      pyodideInstance.then(instance => {
        setPyodide(instance);
        setIsPyodideLoading(false);
      });
      return;
    }

    // --- C'est la première fois : on charge ---
    isLoading = true;
    setIsPyodideLoading(true);

    // 1. Ajouter le <script> de Pyodide (qui est dans /public/pyodide)
    const script = document.createElement('script');
    script.src = '/pyodide/pyodide.js'; // Le chemin vers notre fichier copié
    script.async = true;

    script.onload = () => {
      // 2. Une fois le script chargé, charger Pyodide
      // @ts-ignore (TypeScript ne connaît pas window.loadPyodide)
      pyodideInstance = window.loadPyodide({
        indexURL: '/pyodide/', // Le dossier où trouver les autres fichiers (.wasm, .zip)
      });

      pyodideInstance!.then(instance => {
        setPyodide(instance);
        setIsPyodideLoading(false);
        isLoading = false;
      }).catch(err => {
        console.error("Erreur de chargement Pyodide (instance):", err);
        setIsPyodideLoading(false);
        isLoading = false;
      });
    };

    script.onerror = (err) => {
      console.error("Erreur de chargement du script Pyodide:", err);
      setIsPyodideLoading(false);
      isLoading = false;
    };

    document.body.appendChild(script);

    // Nettoyage au cas où le composant est démonté
    return () => {
      // Ne pas supprimer le script, il doit rester pour les autres pages
    };
  }, []); // Le tableau vide [] signifie "exécuter 1 seule fois"

  return { pyodide, isPyodideLoading };
}