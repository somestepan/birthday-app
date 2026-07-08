import { z } from 'zod';

/** Runtime schema — also the source of the Question type (single source). */
export const questionSchema = z
  .object({
    id: z.string(),
    prompt: z.string(),
    options: z.array(z.string()).min(2),
    correctIndex: z.number().int().nonnegative(),
    funFact: z.string().optional(),
    /**
     * Optional per-option note, aligned 1:1 with `options`. When the user picks
     * an option, its note is shown as the reveal feedback (whether the pick was
     * right or wrong), falling back to `funFact` when a note is absent.
     */
    optionNotes: z.array(z.string()).optional(),
  })
  .refine((q) => q.correctIndex < q.options.length, {
    message: 'correctIndex must point at an existing option',
    path: ['correctIndex'],
  })
  .refine((q) => !q.optionNotes || q.optionNotes.length === q.options.length, {
    message: 'optionNotes must have exactly one entry per option',
    path: ['optionNotes'],
  });

export type Question = z.infer<typeof questionSchema>;

/**
 * Validates the selected answer index. Radio groups hand RHF a string (or
 * `null` when nothing is checked), so we normalize before the numeric check:
 * an empty selection becomes `undefined` and trips the "pick an answer" error,
 * while a real selection is coerced to a number within the option range.
 */
export const answerSchema = (question: Question) =>
  z.object({
    choice: z.preprocess(
      (value) =>
        value === null || value === undefined || value === ''
          ? undefined
          : Number(value),
      z
        .number({ message: 'Pick an answer first 💭' })
        .int()
        .min(0)
        .max(question.options.length - 1),
    ),
  });

export type AnswerForm = { choice: number };
