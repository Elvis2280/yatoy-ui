export const DUMMY_USER = {
  firstName: 'Alex',
  lastName: 'Morgan',
} as const

export function getUserInitials(firstName: string, lastName: string): string {
  return `${firstName[0] ?? ''}${lastName[0] ?? ''}`
}
