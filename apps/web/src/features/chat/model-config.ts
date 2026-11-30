import { z } from "zod";

export const GROQ_MODELS = ["openai/gpt-oss-120b", "openai/gpt-oss-20b"] as const;
export const DEFAULT_GROQ_MODEL = GROQ_MODELS[0];
export const groqModelSchema = z.enum(GROQ_MODELS);
export type GroqModelId = z.infer<typeof groqModelSchema>;
export function resolveGroqModel(value: unknown = DEFAULT_GROQ_MODEL): GroqModelId {
  return groqModelSchema.parse(value);
}
