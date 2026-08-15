import { describe, it, expect } from 'vitest'
import { isMatchInPast, getMatchEndTime } from './matchTime'

describe('isMatchInPast', () => {
  it('날짜와 시간이 현재보다 과거면 true', () => {
    expect(isMatchInPast('2020-01-01', '10:00')).toBe(true)
  })

  it('날짜와 시간이 현재보다 미래면 false', () => {
    expect(isMatchInPast('2099-12-31', '23:59')).toBe(false)
  })

  it('오늘 날짜라도 시간이 지났으면 true', () => {
    const now = new Date()
    const dateStr = now.toISOString().slice(0, 10)
    expect(isMatchInPast(dateStr, '00:00')).toBe(true)
  })

  it('오늘 날짜라도 시간이 안 지났으면 false', () => {
    const now = new Date()
    const dateStr = now.toISOString().slice(0, 10)
    expect(isMatchInPast(dateStr, '23:59')).toBe(false)
  })
})

describe('getMatchEndTime', () => {
  it('경기 시작 시각(date + time)에 duration을 더한 시각을 반환한다', () => {
    const date = new Date(2026, 0, 1, 0, 0, 0, 0) // 자정으로 저장된 경기 날짜
    const end = getMatchEndTime(date, '20:00')
    expect(end).toEqual(new Date(2026, 0, 1, 22, 0, 0, 0))
  })

  it('time이 비어있으면 date 자체를 시작 시각으로 사용한다', () => {
    const date = new Date(2026, 0, 1, 0, 0, 0, 0)
    const end = getMatchEndTime(date, '')
    expect(end).toEqual(new Date(2026, 0, 1, 2, 0, 0, 0))
  })

  it('경기 당일 새벽이라도 아직 경기 시작 전이면 종료 시각은 미래다', () => {
    // 밤 8시 경기인데 자정+2시간(새벽 2시)만 지난 상황 재현
    const date = new Date(2026, 0, 1, 0, 0, 0, 0)
    const end = getMatchEndTime(date, '20:00')
    const earlyMorning = new Date(2026, 0, 1, 2, 0, 0, 0)
    expect(end.getTime() > earlyMorning.getTime()).toBe(true)
  })
})
