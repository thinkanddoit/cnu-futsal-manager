import { Match } from '../types'

/**
 * MOM 투표가 끝났는지 여부.
 * 전원 투표로 조기 집계(voteTallied)됐거나, 투표 마감 시각이 지났으면 마감으로 본다.
 */
export function isMomVoteClosed(
  match: Pick<Match, 'voteTallied' | 'voteDeadline'>,
  now: Date = new Date()
): boolean {
  if (match.voteTallied) return true
  return !!match.voteDeadline && match.voteDeadline < now
}
