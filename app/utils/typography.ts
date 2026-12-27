/** Replace the regular space before `?` with a non-breaking space. */
export function withNbspBeforeQuestion(text: string): string {
  return text.replaceAll(' ?', '\u00A0?')
}
