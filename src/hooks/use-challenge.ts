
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

  // Check if user is premium
  useEffect(() => {
    const subscription = getUserSubscriptionStatus();
    setIsPremiumUser(subscription === "premium");
    setStats(getChallengeStats(subscription === "premium"));
  }, []);

  // Load a random challenge based on language and difficulty
  const loadRandomChallenge = () => {
    const challenge = getRandomChallenge(language, difficulty, isPremiumUser);
    setCurrentChallenge(challenge);
    setCode(challenge.initialCode);
    return challenge;
  };

  // Load challenge when language or difficulty changes
  useEffect(() => {
    loadRandomChallenge();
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
    loadRandomChallenge
  };
};
