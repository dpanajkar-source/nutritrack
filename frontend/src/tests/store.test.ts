import { describe, it, expect } from 'vitest'
import { useUserStore } from '../store'
describe('useUserStore', () => {
  it('updates email', () => {
    const { setEmail } = useUserStore.getState()
    setEmail('demo@example.com')
    expect(useUserStore.getState().email).toBe('demo@example.com')
  })
})