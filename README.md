# Cinematic Emotional Video Showcase

![App Preview](https://imgix.cosmicjs.com/81f3a8e0-521b-11f1-8305-f921d082af6c-autopilot-photo-1506260408121-e353d10b87c7-1779041352292.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A cinematic, mood-driven portfolio website showcasing emotional video scenes and visual styles, built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com).

## Features

- 🎬 Browse cinematic video scenes with rich metadata
- 🎨 Explore visual styles and color grading approaches
- 📸 Optimized imagery via imgix
- 🌙 Dark, moody cinematic UI
- 📱 Fully responsive design
- ⚡ Server Components for fast loading

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a0a03efa6022ba888907a04&clone_repository=6a0a04f7a6022ba888907a27)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Cinematic emotional video of a tired middle-aged man sitting inside a subway train, leaning against the metal wall. The atmosphere feels quiet, lonely, and melancholic. Soft dim yellow cinematic lighting with shallow depth of field. The man slowly breathes while looking down, lost in deep thoughts. His eyes become watery and tears gently roll down his cheeks. Subtle facial emotions showing sadness, emotional pain, and loneliness. Slight camera movement with slow cinematic push-in shot. Background passengers remain blurred and still. Moody color grading, realistic film grain, dramatic shadows, emotional storytelling, ultra realistic, 4K cinematic style, soft motion, natural human expressions, slow motion feeling."

### Code Generation Prompt

> Build a Next.js application for a website called "Cinematic emotional video". The content is managed in Cosmic CMS with the following object types: visual-styles, video-scenes. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Cosmic SDK

## Getting Started

### Prerequisites
- Bun or Node.js 18+
- Cosmic account and bucket

### Installation

```bash
bun install
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all video scenes
const { objects } = await cosmic.objects
  .find({ type: 'video-scenes' })
  .depth(1)
```

## Cosmic CMS Integration

This app uses two object types: `visual-styles` and `video-scenes`, with `video-scenes` connected to `visual-styles` via an object relationship metafield.

## Deployment Options

- Vercel (recommended)
- Netlify

<!-- README_END -->