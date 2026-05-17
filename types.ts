export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
  thumbnail?: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export interface VisualStyle extends CosmicObject {
  type: 'visual-styles';
  metadata: {
    name?: string;
    description?: string;
    color_grading?: string;
    reference_image?: CosmicImage;
  };
}

export interface VideoScene extends CosmicObject {
  type: 'video-scenes';
  metadata: {
    scene_title?: string;
    short_description?: string;
    cinematic_prompt?: string;
    mood?: string;
    lighting_style?: string;
    camera_movement?: string;
    setting?: string;
    duration?: string;
    hero_image?: CosmicImage;
    additional_shots?: CosmicImage[];
    visual_style?: VisualStyle;
  };
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}