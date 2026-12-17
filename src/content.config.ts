import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
	docs: defineCollection({
		loader: docsLoader(),
		schema: docsSchema({
			extend: z.object({
				publication: z.object({
					status: z.enum(['draft', 'available', 'migration']),
					sourceUrl: z.url().optional(),
					version: z.string().min(1).optional(),
					updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
				}),
			}),
		}),
	}),
	i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
};
