/**
 * GamiCOn RoV Matchmaking Formula v2.2
 * 
 * Purpose: Computes a pairwise compatibility score (0–100%) between two RoV players.
 * Design: Base Affinity (mindset/playstyle) x Constraint Multipliers (deal-breakers)
 */

// Helper: Calculate Similarity Factor [0, 1]
const calculateSimilarity = (valA, valB) => {
    return 1 - Math.abs(valA - valB);
};

// Helper: Check if two time sets have overlap
const hasTimeOverlap = (timeSetA, timeSetB) => {
    if (!timeSetA || !timeSetB) return false;
    // Assuming timeSet is an array of strings representing available slots
    return timeSetA.some(time => timeSetB.includes(time));
};

/**
 * Main Matchmaking Function
 * @param {Object} playerA - The current user
 * @param {Object} playerB - The candidate user
 * 
 * Expected Player Object Structure:
 * {
 *   factors: {
 *     I: number, // Intent [0-1]
 *     V: number, // Vibe & Role [0-1]
 *     A: number, // Availability [0-1]
 *     R: number, // Recent Activity [0-1]
 *     C: number, // Communication [0-1]
 *     E: number, // Emotional Stability [0-1]
 *     K: number, // Kindness & Flexibility [0-1]
 *   },
 *   constraints: {
 *     mainRole: string, // 'OFF', 'MID', 'ADC', 'SUPP', 'JUNGLE'
 *     flex: number, // [0-1]
 *     rankTier: number, // 1-9
 *     timeSet: string[], // Array of time blocks e.g. ['evening', 'night']
 *   }
 * }
 */
export const calculateMatchScore = (playerA, playerB) => {
    // 1. Calculate Base Affinity Score
    // Weights: I(0.25), V(0.20), A(0.15), R(0.15), C(0.15), E(0.10), K(0.05)

    const fA = playerA.factors || {};
    const fB = playerB.factors || {};

    // Set default values to 0.5 (neutral) if missing
    const getFactor = (factors, key) => factors[key] !== undefined ? factors[key] : 0.5;

    const simI = calculateSimilarity(getFactor(fA, 'I'), getFactor(fB, 'I'));
    const simV = calculateSimilarity(getFactor(fA, 'V'), getFactor(fB, 'V'));
    const simA = calculateSimilarity(getFactor(fA, 'A'), getFactor(fB, 'A'));
    const simR = calculateSimilarity(getFactor(fA, 'R'), getFactor(fB, 'R'));
    const simC = calculateSimilarity(getFactor(fA, 'C'), getFactor(fB, 'C'));
    const simE = calculateSimilarity(getFactor(fA, 'E'), getFactor(fB, 'E'));
    const simK = calculateSimilarity(getFactor(fA, 'K'), getFactor(fB, 'K'));

    const baseScore =
        (0.25 * simI) +
        (0.20 * simV) +
        (0.15 * simA) +
        (0.15 * simR) +
        (0.15 * simC) +
        (0.10 * simE) +
        (0.05 * simK);

    // 2. Calibration (Score Spread)
    // BaseCal = BaseScore^1.4
    const baseCal = Math.pow(baseScore, 1.4);

    // 3. Constraint Multipliers
    const cA = playerA.constraints || {};
    const cB = playerB.constraints || {};

    // 3.1 RoleMultiplier
    let roleMult = 1.0;
    if (cA.mainRole === cB.mainRole) {
        // Same role conflict logic
        const flexA = cA.flex || 0;
        const flexB = cB.flex || 0;

        if (flexA > 0.7 || flexB > 0.7) {
            roleMult = 0.9;
        } else {
            roleMult = 0.8;
        }
    }

    // 3.2 RankMultiplier
    const rankA = cA.rankTier || 1;
    const rankB = cB.rankTier || 1;
    const rankGap = Math.abs(rankA - rankB);

    // RankMult = max(0, 1 - 0.6 * (Gap / 8)^2)
    const rankMult = Math.max(0, 1 - 0.6 * Math.pow(rankGap / 8, 2));

    // 3.3 SafetyMultiplier
    // If min(E_A, K_A, E_B, K_B) < 0.35 -> 0.85 else 1.0
    const minSafety = Math.min(
        getFactor(fA, 'E'), getFactor(fA, 'K'),
        getFactor(fB, 'E'), getFactor(fB, 'K')
    );

    const safetyMult = minSafety < 0.35 ? 0.85 : 1.0;

    // 3.4 AvailabilityMultiplier
    const availMult = hasTimeOverlap(cA.timeSet, cB.timeSet) ? 1.0 : 0.70;

    // 4. Final Calculation
    const finalScore = baseCal * roleMult * rankMult * safetyMult * availMult;

    // Return percentage integer (0-100)
    return Math.round(finalScore * 100);
};

// Helper to explain the score (optional debugging tool)
export const getMatchBreakdown = (playerA, playerB) => {
    // Re-run logic to return components...
    const score = calculateMatchScore(playerA, playerB);
    return {
        score,
        // In a real app we would refactor to avoid duplication, strictly returning the score above.
        // This is just a placeholder for the idea that you might want to show WHY they matched.
    };
};
