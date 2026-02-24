export function popularScore(votesTotal: number, commentsTotal: number, hoursSinceApproved: number) {
  return (votesTotal + 2 * commentsTotal) / Math.pow(hoursSinceApproved + 2, 1.5);
}
