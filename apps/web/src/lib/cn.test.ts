import { describe, expect, it } from 'vitest'
import { cn } from './cn'

describe('cn', () => {
  it('joins conditional classes', () => {
    const active = false
    expect(cn('a', active && 'b', 'c')).toBe('a c')
  })

  it('lets later tailwind classes win over conflicting ones', () => {
    expect(cn('px-2 text-sm', 'px-4')).toBe('text-sm px-4')
  })
})
