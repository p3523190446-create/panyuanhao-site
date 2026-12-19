import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const PROJECT_CATEGORIES = [
  '硬件与机器人',
  'AI 与算法',
  'Web 与产品',
  '评测与科研',
  '开源工具'
] as const;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    category: z.enum(PROJECT_CATEGORIES),
    featured: z.boolean().default(false),
    order: z.number(),
    period: z.string(),
    context: z.string(),
    role: z.string(),
    status: z.string(),
    award: z.string().optional(),
    summary: z.string(),
    verification: z.string(),
    stack: z.array(z.string()),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    galleryTitle: z.string().optional(),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          caption: z.string(),
          tag: z.string().optional()
        })
      )
      .optional(),
    metrics: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
          note: z.string().optional()
        })
      )
      .optional(),
    roleSpotlight: z
      .object({
        badge: z.string(),
        teamSize: z.string().optional(),
        teamMembers: z.string().optional(),
        advisor: z.string().optional(),
        summary: z.string(),
        myContributions: z.array(z.string()),
        collaborationNote: z.string().optional()
      })
      .optional(),
    architectureFlow: z
      .array(
        z.object({
          step: z.string(),
          title: z.string(),
          detail: z.string()
        })
      )
      .optional(),
    modules: z
      .array(
        z.object({
          code: z.string(),
          name: z.string(),
          category: z.string().optional(),
          busOrInterface: z.string().optional(),
          summary: z.string(),
          collaboration: z.string(),
          details: z.array(z.string()).optional()
        })
      )
      .optional(),
    processTimeline: z
      .array(
        z.object({
          date: z.string(),
          phase: z.string(),
          title: z.string(),
          detail: z.string()
        })
      )
      .optional(),
    officialDocs: z
      .array(
        z.object({
          title: z.string(),
          issuer: z.string(),
          date: z.string(),
          rankHighlight: z.string(),
          pdfUrl: z.string(),
          previewImages: z
            .array(
              z.object({
                src: z.string(),
                caption: z.string()
              })
            )
            .optional()
        })
      )
      .optional(),
    reports: z
      .array(
        z.object({
          title: z.string(),
          tag: z.string().optional(),
          summary: z.string(),
          defaultOpen: z.boolean().optional(),
          sections: z.array(
            z.object({
              heading: z.string(),
              body: z.string().optional(),
              bullets: z.array(z.string()).optional()
            })
          )
        })
      )
      .optional(),
    reflection: z
      .object({
        date: z.string(),
        badge: z.string().optional(),
        title: z.string(),
        verdict: z.string(),
        points: z.array(
          z.object({
            heading: z.string(),
            detail: z.string()
          })
        ),
        nextAction: z.string().optional()
      })
      .optional(),
    liveEmbed: z
      .object({
        title: z.string(),
        description: z.string(),
        url: z.string(),
        openLabel: z.string().optional(),
        badge: z.string().optional()
      })
      .optional(),
    demoUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional()
  })
});

export const collections = { projects };
