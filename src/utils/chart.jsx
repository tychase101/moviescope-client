// Categorise IMDb ratings from list of roles into 6 rating buckets
// Returns array with count of roles per rating range
export function getRatingCounts(roles) {
  const counts = [0, 0, 0, 0, 0, 0]; // Buckets: [0–2), [2–4), [4–6), [6–8), [8–10), 10+

  if (roles) {
    roles.forEach((role) => {
      const rating = role.imdbRating || 0; // Default to 0 if undefined

      // Increment corresponding bucket based on rating range
      if (rating < 2) counts[0]++;
      else if (rating < 4) counts[1]++;
      else if (rating < 6) counts[2]++;
      else if (rating < 8) counts[3]++;
      else if (rating < 10) counts[4]++;
      else counts[5]++;
    });
  }

  return counts;
}
