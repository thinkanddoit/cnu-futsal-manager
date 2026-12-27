import { describe, it, expect } from 'vitest'
import { isMomVoteClosed } from './momVoteStatus'

const now = new Date('2026-12-27T12:00:00Z')

describe('isMomVoteClosed', () => {
  it('voteTallied면 마감', () => {
    expect(isMomVoteClosed({ voteTallied: true, voteDeadline: new Date('2026-12-28T00:00:00Z') }, now)).toBe(true)
  })

  it('마감 시각이 지났으면 voteTallied가 아니어도 마감', () => {
    expect(isMomVoteClosed({ voteTallied: false, voteDeadline: new Date('2026-12-15T12:00:00Z') }, now)).toBe(true)
  })

  it('마감 전이면 진행 중', () => {
    expect(isMomVoteClosed({ voteTallied: false, voteDeadline: new Date('2026-12-28T00:00:00Z') }, now)).toBe(false)
  })

  it('마감 시각이 없으면 투표 결과 없음(미마감)', () => {
    expect(isMomVoteClosed({ voteTallied: false, voteDeadline: null }, now)).toBe(false)
  })
})
