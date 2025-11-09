// -----------------------------------------------------------------
// FICHIER CORRIGÉ : app/formations/python/[[...module]]/page.tsx
// (Ajout de la logique de validation des QCM)
// -----------------------------------------------------------------
"use client"
import { useEffect, useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import coursesData from "@/data/courses.json"

// --- Notre logique Supabase ---
import { supabase } from "@/lib/supabaseClient" 
import { saveExerciseProgress } from "@/lib/progression" 
import { usePyodide } from "@/lib/usePyodide"

// --- Interfaces (Types) ---
interface UserProgress {
  exercise_id: string
  completed: boolean
}

interface Quiz {
  id: string
  type: "quiz" | "code-editor" | "multiple-choice"
  question: string
  options?: string[]
  starterCode?: string
  solution?: string
  correctAnswer?: number // L'index de la bonne réponse pour les QCM
}
interface Section {
  id: string
  title: string
  content: string
  codeExamples?: string[]
  quiz?: Quiz[]
}
interface Module {
  id: number
  title: string
  shortTitle: string
  description: string
  duration: string
  sections: Section[]
}


export default function FormationPage({ params }: { params: { module?: string[] } }) {
  const router = useRouter()
  
  // --- États Supabase ---
  const [user, setUser] = useState<User | null>(null)
  const [progress, setProgress] = useState<UserProgress[]>([])
  const [loading, setLoading] = useState(true)

  // --- États Pyodide ---
  const { pyodide, isPyodideLoading } = usePyodide()
  const [codeInputs, setCodeInputs] = useState<{ [key: string]: string }>({})
  const [codeOutputs, setCodeOutputs] = useState<{ [key: string]: string }>({})

  // <-- MODIFICATION 1 : Nouvel état pour mémoriser les réponses aux QCM
  const [quizSelections, setQuizSelections] = useState<{ [key: string]: number }>({})
  const [quizMessages, setQuizMessages] = useState<{ [key: string]: string }>({})

  const moduleParam = params.module?.[0]
  const moduleId = moduleParam ? Number.parseInt(moduleParam) : 0

  // --- Récupération des données (Supabase) ---
  useEffect(() => {
    async function fetchData() {
      // (Le code de fetchData ne change pas)
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        setLoading(false)
        if (moduleId !== 0) router.push("/connexion")
        return
      }
      setUser(session.user)
      const { data: progressData, error } = await supabase
        .from('user_progress')
        .select('exercise_id, completed')
        .eq('user_id', session.user.id)
      
      if (error) {
        console.error("Erreur de récupération:", error.message)
      } else {
        setProgress(progressData as UserProgress[])
      }
      setLoading(false)
    }
    fetchData()
  }, [moduleId, router])

  // --- Logique d'exécution (Pyodide) ---
  const runCode = async (exerciseId: string, codeToRun: string) => {
    // (Le code de runCode ne change pas)
    if (!pyodide) {
      setCodeOutputs(prev => ({ ...prev, [exerciseId]: "Erreur: Pyodide non chargé." }));
      return;
    }
    setCodeOutputs(prev => ({ ...prev, [exerciseId]: "Exécution..." }));

    try {
      let output = "";
      let errorOutput = "";
      pyodide.setStdout({ batched: (out) => { output += out + "\n"; } });
      pyodide.setStderr({ batched: (err) => { errorOutput += err + "\n"; } });

      await pyodide.runPythonAsync(codeToRun);

      if (errorOutput) {
        setCodeOutputs(prev => ({ ...prev, [exerciseId]: errorOutput }));
        return errorOutput;
      } else {
        setCodeOutputs(prev => ({ ...prev, [exerciseId]: output }));
        return output;
      }
    } catch (err: any) {
      const errorMsg = err.toString();
      setCodeOutputs(prev => ({ ...prev, [exerciseId]: errorMsg }));
      return errorMsg;
    }
  }

  // <-- MODIFICATION 2 : Logique de validation (Quiz + Code) MISE À JOUR
  const handleValidation = async (quiz: Quiz) => {
    const exerciseId = `module_${moduleId}_quiz_${quiz.id}`
    setQuizMessages(prev => ({ ...prev, [quiz.Id]: "" })); // Vide le message d'erreur si on change
    if (quiz.type === "code-editor") {
      const userCode = codeInputs[quiz.id] || quiz.starterCode || "";
      const output = await runCode(quiz.id, userCode);
      
      if (output.trim() === quiz.solution?.trim()) {
        setCodeOutputs(prev => ({ ...prev, [quiz.id]: `${output}\n✅ Bonne réponse ! Sauvegarde...` }));
        const { success } = await saveExerciseProgress(exerciseId);
        if (success) {
          setProgress(prev => [...prev, { exercise_id: exerciseId, completed: true }]);
        }
      } else {
        setCodeOutputs(prev => ({ ...prev, [quiz.id]: `${output}\n❌ Réponse incorrecte.` }));
      }
    } 
    else if (quiz.type === "multiple-choice") {
      const selectedOptionIndex = quizSelections[quiz.id];

      if (selectedOptionIndex === undefined) {
        setQuizMessages(prev => ({ ...prev, [quiz.id]: "Veuillez sélectionner une réponse." }));
        return;
      }

      if (selectedOptionIndex === quiz.correctAnswer) {
        setQuizMessages(prev => ({ ...prev, [quiz.id]: "✅ Bonne réponse ! Sauvegarde..." }));
        const { success } = await saveExerciseProgress(exerciseId);
        if (success) {
          setProgress(prev => [...prev, { exercise_id: exerciseId, completed: true }]);
        }
      } else {
        setQuizMessages(prev => ({ ...prev, [quiz.id]: "❌ Réponse incorrecte. Essayez encore !" }));
      }
    }
  }
  
  const handleCodeChange = (quizId: string, newCode: string) => {
    setCodeInputs(prev => ({ ...prev, [quizId]: newCode }));
  }

  // <-- MODIFICATION 3 : Nouvelle fonction pour gérer le clic sur un QCM
  const handleQuizSelectionChange = (quizId: string, optionIndex: number) => {
    setQuizSelections(prev => ({ ...prev, [quizId]: optionIndex }));
    setQuizMessages(prev => ({ ...prev, [quizId]: "" }));
  }


  // --- AFFICHAGE ---

  // (Le code d'affichage du chargement ne change pas)
  if (loading || isPyodideLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <p className="text-center text-muted-foreground">
            {loading ? "Chargement de votre progression..." : "Chargement du moteur Python (15 Mo)..."}
          </p>
        </div>
      </div>
    )
  }

  // (Le code "Module non trouvé" ne change pas)
  const currentModule = coursesData.modules.find((m) => m.id === moduleId) as Module | undefined;
  if (!currentModule) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <p className="text-center text-muted-foreground">Module non trouvé</p>
        </div>
      </div>
    )
  }

  const availableModules = user ? coursesData.modules : [coursesData.modules[0]]
  const progressMap = new Map(
    progress.map(item => [item.exercise_id, item.completed])
  )

  // (Le code JSX principal ne change pas jusqu'à la section des quiz)
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Sidebar (ne change pas) */}
          <aside className="md:col-span-1">
            <div className="space-y-2">
              <h3 className="font-bold text-sm text-muted-foreground uppercase mb-4">Modules</h3>
              {availableModules.map((module) => {
                const exerciseId = `module_${module.id}_completed` 
                const isCompleted = progressMap.get(exerciseId) === true
                return (
                  <Link key={module.id} href={`/formations/python/${module.id}`}>
                    <button
                      className={`w-full text-left px-4 py-2 rounded-lg transition ${
                        module.id === moduleId
                          ? "bg-primary/20 text-primary font-semibold"
                          : "text-muted-foreground hover:bg-card"
                      }`}
                    >
                      {isCompleted && "✅ "}{module.shortTitle}
                    </button>
                  </Link>
                )
              })}
            </div>
          </aside>

          {/* Contenu principal (ne change pas) */}
          <div className="md:col-span-3">
            <div className="mb-8">
              <Link href="/formations">
                <Button variant="outline" size="sm">
                  ← Retour
                </Button>
              </Link>
            </div>
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl font-bold mb-2 gradient-accent-text">{currentModule.title}</h1>
                <p className="text-muted-foreground">Durée: {currentModule.duration}</p>
                <p className="text-muted-foreground mt-4">{currentModule.description}</p>
              </div>
            
              {/* Boucle sur les sections (ne change pas) */}
              {currentModule.sections.map((section) => (
                <div key={section.id} className="border-t border-border pt-8">
                  <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                  <p className="text-muted-foreground whitespace-pre-wrap mb-6">{section.content}</p>

                  {/* Exemples de code (ne change pas) */}
                  {section.codeExamples && section.codeExamples.length > 0 && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-3">Exemples de code:</h3>
                      <pre className="bg-card p-4 rounded-lg border border-border overflow-x-auto text-sm">
                        {section.codeExamples.join("\n")}
                      </pre>
                    </div>
                  )}

                  {/* --- MODIFICATION 4 : Mise à jour du rendu des QCM --- */}
                  {section.quiz && section.quiz.length > 0 && (
                    <div className="mb-6 space-y-4">
                      <h3 className="text-lg font-semibold">Exercice Pratique:</h3>
                      
                      {section.quiz.map((q) => (
                        <div key={q.id} className="bg-card p-4 rounded-lg border border-border">
                          <p className="font-semibold mb-3">{q.question}</p>
                          
                          {q.type === "code-editor" ? (
                            // (Le code-editor ne change pas)
                            <div className="space-y-4">
                              <textarea
                                className="w-full h-48 p-2 font-mono text-sm bg-input border border-border rounded-lg"
                                value={codeInputs[q.id] ?? q.starterCode}
                                onChange={(e) => handleCodeChange(q.id, e.target.value)}
                                spellCheck="false"
                              />
                              <pre className="bg-input p-4 rounded-lg border border-border overflow-x-auto text-sm min-h-[50px]">
                                <code>{codeOutputs[q.id] || "Le résultat s'affichera ici."}</code>
                              </pre>
                              <Button
                                size="sm"
                                className="mt-4 gradient-accent-button text-white border-0"
                                onClick={() => handleValidation(q)}
                              >
                                Valider le code
                              </Button>
                            </div>
                            
                          ) : (
                            // CAS 2: C'est un QCM (Code mis à jour)
                            <div>
                              <div className="space-y-2">
                                {q.options?.map((option, optIdx) => (
                                  <label key={optIdx} className="flex items-center gap-2 cursor-pointer">
                                    <input 
                                      type="radio" 
                                      name={`quiz-${q.id}`} 
                                      value={optIdx} 
                                      className="w-4 h-4"
                                      // On lie le bouton à notre état
                                      checked={quizSelections[q.id] === optIdx}
                                      onChange={() => handleQuizSelectionChange(q.id, optIdx)}
                                    />
                                    <span className="text-sm">{option}</span>
                                  </label>
                                ))}
                              </div>
                              
                              {/* Afficher le message de succès/erreur pour ce QCM */}
                              {quizMessages[q.id] && (
                                <p className={`text-sm mt-3 ${
                                  quizMessages[q.id].startsWith('✅') ? 'text-green-500' : 'text-red-500'
                                }`}>
                                  {quizMessages[q.id]}
                                </p>
                              )}

                              <Button
                                size="sm"
                                className="mt-4 gradient-accent-button text-white border-0"
                                onClick={() => handleValidation(q)}
                              >
                                Valider le Quiz
                              </Button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div> 
          </div> 
        </div> 
      </main> 
    </div>
  )
}