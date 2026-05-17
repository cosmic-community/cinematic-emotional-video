import Link from 'next/link'
import { VideoScene } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function Hero({ featuredScene }: { featuredScene?: VideoScene }) {
  const heroImage = featuredScene?.metadata?.hero_image
  const title = featuredScene
    ? getMetafieldValue(featuredScene.metadata?.scene_title) || featuredScene.title
    : 'Emotion in Motion'

  return (
    <section className="relative h-[90vh] overflow-hidden film-grain">
      {heroImage ? (
        <img
          src={`${heroImage.imgix_url}?w=2400&h=1600&fit=crop&auto=format,compress`}
          alt={title}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-cinema-dark via-cinema-gray to-cinema-black" />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-cinema-black via-cinema-black/40 to-transparent" />

      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <p className="text-cinema-warm uppercase tracking-[0.4em] text-xs mb-6">
              A Visual Story
            </p>
            <h1 className="font-display text-5xl md:text-8xl text-cinema-mist leading-none text-shadow-cinema mb-6">
              {title}
            </h1>
            <p className="text-cinema-fog text-lg md:text-xl italic leading-relaxed max-w-2xl mb-10">
              Quiet, lonely, melancholic. Soft dim yellow lighting. The slow push-in of a camera
              finding truth in the smallest tremor of a human face.
            </p>
            {featuredScene && (
              <Link
                href={`/scenes/${featuredScene.slug}`}
                className="inline-block border border-cinema-warm text-cinema-warm hover:bg-cinema-warm hover:text-cinema-black transition-all duration-300 px-8 py-4 uppercase text-xs tracking-[0.3em]"
              >
                Enter the Scene →
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}