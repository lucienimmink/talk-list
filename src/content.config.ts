import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

const talks = defineCollection({
	loader: file("src/data/talks.json"),
	schema: z.object({
		venue: z.string(),
		location: z.string(),
		title: z.string().optional(),
		sessionID: z.number().optional(),
		date: z.string().date(),
		link: z.object({
			url: z.string().url(),
			type: z.enum(["website", "youtube"]),
		}).optional(),
	}),
});

const sessions = defineCollection({
	loader: file("src/data/sessions.json"),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		url: z.string().url().optional(),
		sessionID: z.number(),
	}),
});

const projects = defineCollection({
	loader: file("src/data/projects.json"),
	schema: ({ image }) =>
		z.object({
			order: z.number(),
			name: z.string(),
			icon: z.string(),
			emoji: z.string(),
			description: z.string(),
			tags: z.array(z.string()),
			website: z.string().url().optional(),
			source: z.string().url(),
			screenshot: z.object({
				light: image(),
				dark: image(),
				alt: z.string(),
			}).optional(),
		}),
});

/* Smaller projects, listed briefly below the project cards. */
const moreProjects = defineCollection({
	loader: file("src/data/more-projects.json"),
	schema: z.object({
		order: z.number(),
		name: z.string(),
		description: z.string(),
		tags: z.array(z.string()),
		source: z.string().url(),
	}),
});

export const collections = { talks, sessions, projects, moreProjects };