// app/styles/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getVisualStyle, getVideoScenes, getMetafieldValue } from '@/lib/cosmic'
import SceneCard from '@/components/SceneCard'

export default async function StylePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const style = await getVisualStyle(slug)

  if (!style) {
    notFound()
  }

  const allScenes = await getVideoScenes()
  const relatedScenes = allScenes.filter(
    (scene) => scene.metadata?.visual_style?.id === style.id
  )

  const referenceImage = style.metadata?.reference_image
  const name = getMetafieldValue(style.metadata?.name) || style.title

  return (
    <article>
      {referenceImage && (
        <div className="relative h-[60vh] overflow-hidden film-grain">
          <img
            src={`${referenceImage.imgix_url}?w=2400&h=1200&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 gradient-fade" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
            <div className="max-w-5xl mx-auto">
              <Link href="/styles" className="text-cinema-warm text-xs uppercase tracking-[0.3em] hover:text-cinema-gold transition-colors">
                ← Back to Styles
              </Link>
              <h1 className="font-display text-4xl md:text-7xl text-cinema-mist mt-4 text-shadow-cinema">
                {name}
              </h1>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-5xl mx-auto px-6 py-16">
        {style.metadata?.description && (
          <section className="mb-16">
            <h2 className="text-cinema-warm uppercase tracking-[0.3em] text-xs mb-4">Description</h2>
            <p className="font-display text-2xl md:text-3xl text-cinema-mist italic leading-relaxed">
              {getMetafieldValue(style.metadata.description)}
            </p>
          </section>
        )}

        {style.metadata?.color_grading && (
          <section className="mb-16">
            <h2 className="text-cinema-warm uppercase tracking-[0.3em] text-xs mb-4">Color Grading</h2>
            <div className="bg-cinema-dark border-l-2 border-cinema-warm p-6 md:p-8">
              <p className="text-cinema-mist leading-loose whitespace-pre-wrap">
                {getMetafieldValue(style.metadata.color_grading)}
              </p>
            </div>
          </section>
        )}

        {relatedScenes.length > 0 && (
          <section className="mt-20">
            <h2 className="text-cinema-warm uppercase tracking-[0.3em] text-xs mb-8">Scenes in This Style</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedScenes.map((scene) => (
                <SceneCard key={scene.id} scene={scene} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  )
}