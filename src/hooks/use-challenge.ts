
import { useState, useEffect } from "react";
import { getRandomChallenge, getChallengeStats } from "@/data/challenges";
import { getUserSubscriptionStatus } from "@/lib/utils";

export interface ChallengeStats {
  availableCount: number;
  totalCount: number;
  freeCount: number;
  premiumCount: number;
}

export const useChallenge = (
  initialLanguage: "python" | "sql",
  initialDifficulty: "easy" | "medium" | "hard",
  challengeId: string | null
) => {
  const [language, setLanguage] = useState<"python" | "sql">(initialLanguage);
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">(initialDifficulty);
  const [currentChallenge, setCurrentChallenge] = useState<any>(null);
  const [code, setCode] = useState("");
  const [isPremiumUser, setIsPremiumUser] = useState(false);
  const [stats, setStats] = useState<ChallengeStats>({
    availableCount: 0,
    totalCount: 0,
    freeCount: 0,
    premiumCount: 0
  });
  const [completedChallengeIds, setCompletedChallengeIds] = useState<Set<string>>(new Set());

  // Check if user is premium
  useEffect(() => {
    const subscription = getUserSubscriptionStatus();
    setIsPremiumUser(subscription === "premium");
    setStats(getChallengeStats(subscription === "premium"));
  }, []);

  // Load a random challenge based on language and difficulty
  const loadRandomChallenge = () => {
    console.log(`Loading random challenge: language=${language}, difficulty=${difficulty}, isPremium=${isPremiumUser}`);
    // Get a new challenge, ensuring it's not one we've completed already
    let newChallenge;
    let attempts = 0;
    const maxAttempts = 10; // Prevent infinite loops
    
    do {
      newChallenge = getRandomChallenge(language, difficulty, isPremiumUser);
      attempts++;
    } while (completedChallengeIds.has(newChallenge.id) && attempts < maxAttempts);
    
    // If we've seen all challenges, reset the completed list
    if (attempts >= maxAttempts) {
      setCompletedChallengeIds(new Set()); // Reset completed challenges
    }
    
    setCurrentChallenge(newChallenge);
    setCode(newChallenge.initialCode);
    return newChallenge;
  };

  // Mark a challenge as completed
  const markChallengeCompleted = (challengeId: string) => {
    setCompletedChallengeIds(prev => {
      const updated = new Set(prev);
      updated.add(challengeId);
      return updated;
    });
  };

  // Load challenge when language or difficulty changes
  useEffect(() => {
    // Only load a new challenge if we're not looking for a specific challenge ID
    if (!challengeId) {
      loadRandomChallenge();
    } else {
      // TODO: Implement loading specific challenge by ID if needed
      console.log(`Loading specific challenge with ID: ${challengeId}`);
      // For now, just load a random challenge
      loadRandomChallenge();
    }
  }, [language, difficulty, isPremiumUser, challengeId]);

  return {
    language,
    setLanguage,
    difficulty,
    setDifficulty,
    currentChallenge,
    setCurrentChallenge,
    code,
    setCode,
    isPremiumUser,
    stats,
    loadRandomChallenge,
    markChallengeCompleted
  };
};
