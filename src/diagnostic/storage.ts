const DIAGNOSTIC_DONE_KEY = 'calculus-from-scratch:diagnostic-done'

export function loadDiagnosticDone(): boolean {
  return localStorage.getItem(DIAGNOSTIC_DONE_KEY) === 'true'
}

export function saveDiagnosticDone(): void {
  localStorage.setItem(DIAGNOSTIC_DONE_KEY, 'true')
}
