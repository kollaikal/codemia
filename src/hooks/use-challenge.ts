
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
  initialLanguage: "python" | "typescript" | "c" | "cpp" | "javascript",
  initialDifficulty: "easy" | "medium" | "hard",
  challengeId: string | null
) => {
  const [language, setLanguage] = useState<"python" | "typescript" | "c" | "cpp" | "javascript">(initialLanguage);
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
  const [seenChallengeIds, setSeenChallengeIds] = useState<Set<string>>(new Set());

  // Check if user is premium
  useEffect(() => {
    const checkSubscription = async () => {
      const subscription = await getUserSubscriptionStatus();
      setIsPremiumUser(subscription === "premium");
      setStats(getChallengeStats(subscription === "premium"));
    };
    
    checkSubscription();
  }, []);

  // Load a random challenge based on language and difficulty
  const loadRandomChallenge = () => {
    console.log(`Loading random challenge: language=${language}, difficulty=${difficulty}, isPremium=${isPremiumUser}`);
    
    // Get a new challenge, ensuring it's not one we've seen recently
    let newChallenge;
    let attempts = 0;
    const maxAttempts = 20; // Increased from 10 to 20 to try harder to find unseen challenges
    
    do {
      newChallenge = getRandomChallenge(language, difficulty, isPremiumUser);
      attempts++;
      
      // If we've tried many times and still can't find a new challenge, reset the seen list
      // but keep the completed list intact
      if (attempts >= maxAttempts / 2 && seenChallengeIds.size > 3) {
        console.log("Resetting seen challenges list to find more variety");
        setSeenChallengeIds(new Set(Array.from(completedChallengeIds))); // Only keep completed ones as seen
        break;
      }
    } while (seenChallengeIds.has(newChallenge.id) && attempts < maxAttempts);
    
    // Add this challenge to seen challenges
    setSeenChallengeIds(prev => {
      const updated = new Set(prev);
      updated.add(newChallenge.id);
      return updated;
    });
    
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
    
    // Also mark it as seen
    setSeenChallengeIds(prev => {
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
    markChallengeCompleted,
    completedChallengeIds,
    seenChallengeIds
  };
};
