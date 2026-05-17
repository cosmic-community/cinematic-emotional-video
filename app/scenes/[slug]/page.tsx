// app/scenes/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getVideoScene } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function ScenePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const scene = await getVideoScene(slug)

  if (!scene) {
    notFound()
  }

  const heroImage = scene.metadata?.hero_image
  const additionalShots = scene.metadata?.additional_shots || []
  const visualStyle = scene.metadata?.visual_style
  const title = getMetafieldValue(scene.metadata?.scene_title) || scene.title

  return (
    <article>
      {heroImage && (
        <div className="relative h-[70vh] overflow-hidden film-grain">
          <img
            src={`${heroImage.imgix_url}?w=2400&h=1400&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 gradient-fade" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
            <div className="max-w-5xl mx-auto">
              <Link href="/scenes" className="text-cinema-warm text-xs uppercase tracking-[0.3em] hover:text-cinema-gold transition-colors">
                ← Back to Scenes
              </Link>
              <h1 className="font-display text-4xl md:text-7xl text-cinema-mist mt-4 text-shadow-cinema">
                {title}
              </h1>
              {scene.metadata?.short_description && (
                <p className="text-cinema-fog mt-4 max-w-2xl italic">
                  {getMetafieldValue(scene.metadata.short_description)}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 border-y border-cinema-gray py-8">
          <MetaItem label="Mood" value={getMetafieldValue(scene.metadata?.mood)} />
          <MetaItem label="Lighting" value={getMetafieldValue(scene.metadata?.lighting_style)} />
          <MetaItem label="Camera" value={getMetafieldValue(scene.metadata?.camera_movement)} />
          <MetaItem label="Duration" value={getMetafieldValue(scene.metadata?.duration)} />
        </div>

        {scene.metadata?.setting && (
          <section className="mb-16">
            <h2 className="text-cinema-warm uppercase tracking-[0.3em] text-xs mb-4">Setting</h2>
            <p className="font-display text-2xl md:text-3xl text-cinema-mist italic leading-relaxed">
              {getMetafieldValue(scene.metadata.setting)}
            </p>
          </section>
        )}

        {scene.metadata?.cinematic_prompt && (
          <section className="mb-16">
            <h2 className="text-cinema-warm uppercase tracking-[0.3em] text-xs mb-4">Cinematic Prompt</h2>
            <div className="bg-cinema-dark border-l-2 border-cinema-warm p-6 md:p-8">
              <p className="text-cinema-mist leading-loose whitespace-pre-wrap">
                {getMetafieldValue(scene.metadata.cinematic_prompt)}
              </p>
            </div>
          </section>
        )}

        {visualStyle && (
          <section className="mb-16">
            <h2 className="text-cinema-warm uppercase tracking-[0.3em] text-xs mb-6">Visual Style</h2>
            <Link
              href={`/styles/${visualStyle.slug}`}
              className="block bg-cinema-dark border border-cinema-gray hover:border-cinema-warm transition-colors p-6 md:p-8 group"
            >
              <div className="flex flex-col md:flex-row gap-6">
                {visualStyle.metadata?.reference_image && (
                  <img
                    src={`${visualStyle.metadata.reference_image.imgix_url}?w=600&h=400&fit=crop&auto=format,compress`}
                    alt={getMetafieldValue(visualStyle.metadata?.name) || visualStyle.title}
                    className="w-full md:w-64 h-48 object-cover"
                  />
                )}
                <div>
                  <h3 className="font-display text-2xl text-cinema-mist group-hover:text-cinema-gold transition-colors mb-2">
                    {getMetafieldValue(visualStyle.metadata?.name) || visualStyle.title}
                  </h3>
                  {visualStyle.metadata?.description && (
                    <p className="text-cinema-fog text-sm leading-relaxed">
                      {getMetafieldValue(visualStyle.metadata.description)}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          </section>
        )}

        {additionalShots.length > 0 && (
          <section className="mb-16">
            <h2 className="text-cinema-warm uppercase tracking-[0.3em] text-xs mb-6">Additional Shots</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {additionalShots.map((shot, idx) => (
                <div key={idx} className="film-grain relative overflow-hidden">
                  <img
                    src={`${shot.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                    alt={`${title} - shot ${idx + 1}`}
                    className="w-full h-auto"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  )
}

function MetaItem({ label, value }: { label: string; value: string }) {
  if (!value) return null
  return (
    <div>
      <p className="text-cinema-warm uppercase tracking-[0.2em] text-[10px] mb-2">{label}</p>
      <p className="text-cinema-mist text-sm">{value}</p>
    </div>
  )
}