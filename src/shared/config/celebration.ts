/**
 * Personal, private content lives here (and in the entity data files).
 * Keeping it in the project — not in the URL — means private text and photos
 * are never leaked through shareable links or query params.
 *
 * The recipient name can still be overridden via a `?to=` query param for a
 * light personalization, but it falls back to the value below.
 */
export const RECIPIENT = {
  /** Default display name; can be overridden with `?to=Name`. */
  name: 'Marina',
  /** Date of birth — June 2, 2005. */
  birthDate: '2005-06-02',
  pronoun: 'she',
  field: 'Political Science',
  university: 'HSE University (Higher School of Economics)',
  dream: 'moving to Germany for a master’s degree',
} as const;

/**
 * The personal birthday message, shown on the wish screen. Each string is a
 * paragraph, revealed one after another. Edit freely — `{name}` is replaced
 * with the recipient's display name at render time.
 */
export const WISH_PARAGRAPHS: readonly string[] = [
  'Happy birthday, {name}.',
  'Watching you turn big ideas into real plans — the late nights at HSE, the political science you actually care about, the move to Germany you’re bravely chasing — never stops amazing me.',
  'Whatever this next year brings, exams, applications, a new country, I’m on your side for all of it.',
  'Thank you for being exactly you. 💛',
];

/** How many years are being celebrated, derived from the birth date. */
export function getAge(today: Date = new Date()): number {
  const birth = new Date(RECIPIENT.birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const hasHadBirthday =
    today.getMonth() > birth.getMonth() ||
    (today.getMonth() === birth.getMonth() &&
      today.getDate() >= birth.getDate());
  if (!hasHadBirthday) age -= 1;
  return age;
}
