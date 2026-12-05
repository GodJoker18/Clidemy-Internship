/**
 * Fisher-Yates shuffle returning a new shuffled array without mutating input.
 */
export function fisherYatesShuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Shuffles an array using Fisher-Yates while ensuring the output order differs from
 * both the original unshuffled order and the previous round's order (when length > 2).
 */
export function shuffleAvoidingOrder(items, previousKeys = [], getKey = (item) => item.id) {
  if (items.length <= 1) return [...items];

  const originalSig = items.map(getKey).join('|');
  const prevSig = previousKeys.join('|');

  let shuffled = fisherYatesShuffle(items);
  let attempts = 0;

  while (attempts < 12) {
    const sig = shuffled.map(getKey).join('|');
    const matchesOriginal = sig === originalSig;
    const matchesPrev = prevSig && sig === prevSig;

    if (!matchesOriginal && !matchesPrev) {
      return shuffled;
    }
    shuffled = fisherYatesShuffle(items);
    attempts += 1;
  }

  // Fallback swap if random retries collided on tiny lists
  if (shuffled.length >= 2) {
    [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
  }
  return shuffled;
}

/**
 * Picks a random game ID from the catalog without repeating the current one consecutively.
 */
export function pickSurpriseGameId(games, currentGameId) {
  if (!games.length) return null;
  const pool = games.length > 1 ? games.filter((g) => g.id !== currentGameId) : games;
  const randomIdx = Math.floor(Math.random() * pool.length);
  return pool[randomIdx].id;
}
