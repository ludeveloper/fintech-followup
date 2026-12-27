// Portfolio-only hold: the external backend's authority is unverified.
// Not a runtime or environment switch. Reopening requires a reviewed PR.
export function isApprovedForExternalProcessing(): boolean {
  return false
}
