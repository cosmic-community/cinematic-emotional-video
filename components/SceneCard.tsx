import Link from 'next/link'
import { VideoScene } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function SceneCard({ scene }: { scene: VideoScene }) {
  const heroImage = scene.metadata?.hero_image
  const title = getMetafieldValue(scene.metadata?.scene_title) || scene.title
  const mood = getMetafieldValue(scene.metadata?.mood)
  const description = getMetafieldValue(scene.metadata?.short_description)

  return (
    <Link
      href={`/scenes/${scene.slug}`}
      className="group block bg-cinema-dark border border-cinema-gray hover:border-cinema-warm transition-all duration-500 overflow-hidden"
    >
      <div className="relative aspect-[4/3] overflow-hidden film-grain">
        {heroImage ? (
          <img
            src={`${heroImage.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-cinema-gray to-cinema-dark" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-black/80 to-transparent" />
        {mood && (
          <span className="absolute top-4 left-4 bg-cinema-black/70 border border-cinema-warm/40 text-cinema-warm text-[10px] uppercase tracking-[0.2em] px-3 py-1">
            {mood}
          </span>
        )}
      </div>

      <div className="p-6">
        <h3 className="font-display text-2xl text-cinema-mist group-hover:text-cinema-gold transition-colors mb-3 leading-tight">
          {title}
        </h3>
        {description && (
          <p className="text-cinema-fog text-sm leading-relaxed italic line-clamp-3">
            {description}
          </p>
        )}
        <p className="text-cinema-warm text-xs uppercase tracking-[0.3em] mt-5 opacity-0 group-hover:opacity-100 transition-opacity">
          Watch the Scene →
        </p>
      </div>
    </Link>
  )
}