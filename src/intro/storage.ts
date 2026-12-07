const INTRO_SEEN_KEY = 'calculus-from-scratch:intro-seen'

export function loadIntroSeen(): boolean {
  return localStorage.getItem(INTRO_SEEN_KEY) === 'true'
}

export function saveIntroSeen(): void {
  localStorage.setItem(INTRO_SEEN_KEY, 'true')
}
