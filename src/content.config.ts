import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const produtos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/produtos' }),
  schema: ({ image }) =>
    z.object({
      nome: z.string(),
      descricao: z.string(),
      imagem: image(),
      alt: z.string(),
      mensagemWhatsapp: z.string().optional(),
      tags: z.array(z.string()).default([]),
      preco: z.number().optional(),
      ordem: z.number().default(0),
      publicado: z.boolean().default(true),
    }),
});

export const collections = { produtos };
