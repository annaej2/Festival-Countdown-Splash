import { z } from 'zod';
import { insertSignupSchema, signups } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  signups: {
    create: {
      method: 'POST' as const,
      path: '/api/signups' as const,
      input: insertSignupSchema,
      responses: {
        201: z.custom<typeof signups.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type SignupInput = z.infer<typeof api.signups.create.input>;
export type SignupResponse = z.infer<typeof api.signups.create.responses[201]>;
export type ValidationError = z.infer<typeof errorSchemas.validation>;
