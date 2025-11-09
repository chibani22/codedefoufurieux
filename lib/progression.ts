// Fichier : lib/utils/progression.ts

import { supabase } from "./supabaseClient.js"; // Importe le client Supabase

/**
 * Sauvegarde la progression d'un exercice pour l'utilisateur connecté.
 * Utilise 'upsert' pour créer ou mettre à jour l'entrée.
 *
 * @param {string} exerciseId - L'identifiant unique de l'exercice (ex: "module_1_quiz_1")
 */
export async function saveExerciseProgress(exerciseId: string) {
  try {
    // 1. Récupérer l'utilisateur actuellement connecté
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Utilisateur non connecté. Impossible de sauvegarder.');

    // 2. Préparer l'objet de données à sauvegarder
    // (correspond à votre schéma 'user_progress')
    const progressData = {
      user_id: user.id,
      exercise_id: exerciseId,
      completed: true,
      last_completed_at: new Date().toISOString(), // Date et heure actuelles
    };

    // 3. Utiliser "upsert"
    // 'upsert' = "UPDATE or INSERT".
    // Il essaie de mettre à jour. S'il ne trouve rien, il insère.
    const { error } = await supabase
      .from('user_progress')
      .upsert(progressData, {
        // 'onConflict' dit à Supabase quelle est la clé unique.
        // Si une ligne existe déjà avec ce 'user_id' ET cet 'exercise_id',
        // elle sera mise à jour au lieu de créer un doublon.
        onConflict: 'user_id, exercise_id'
      });

    if (error) throw error; // S'il y a une erreur, on l'envoie au 'catch'

    console.log(`Progression sauvegardée avec succès pour: ${exerciseId}`);
    return { success: true, error: null };

  } catch (error: any) {
    console.error('Erreur lors de la sauvegarde de la progression:', error.message);
    return { success: false, error: error.message };
  }
}