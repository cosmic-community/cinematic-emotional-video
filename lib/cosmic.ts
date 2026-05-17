import { createBucketClient } from '@cosmicjs/sdk'
import { VideoScene, VisualStyle, hasStatus } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

export async function getVideoScenes(): Promise<VideoScene[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'video-scenes' })
      .props(['id', 'title', 'slug', 'metadata', 'type'])
      .depth(1)
    return response.objects as VideoScene[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch video scenes')
  }
}

export async function getVideoScene(slug: string): Promise<VideoScene | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'video-scenes', slug })
      .props(['id', 'title', 'slug', 'metadata', 'type'])
      .depth(1)
    return response.object as VideoScene
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch video scene')
  }
}

export async function getVisualStyles(): Promise<VisualStyle[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'visual-styles' })
      .props(['id', 'title', 'slug', 'metadata', 'type'])
      .depth(1)
    return response.objects as VisualStyle[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error('Failed to fetch visual styles')
  }
}

export async function getVisualStyle(slug: string): Promise<VisualStyle | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'visual-styles', slug })
      .props(['id', 'title', 'slug', 'metadata', 'type'])
      .depth(1)
    return response.object as VisualStyle
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null
    throw new Error('Failed to fetch visual style')
  }
}