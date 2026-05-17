import Link from 'next/link'
import { getVideoScenes, getVisualStyles } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import SceneCard from '@/components/SceneCard'
import StyleCard from '@/components/StyleCard'

export default async function HomePage() {
  const [scenes, styles] = await Promise.all([
    getVideoScenes(),
    getVisualStyles(),
  ])

  const featuredScenes = scenes.slice(0, 6)
  const featuredStyles = styles.slice(0, 3)

  return (
    <div>
      <Hero featuredScene={scenes[0]} />

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-12 border-b border-cinema-gray pb-6">
          <div>
            <p className="text-cinema-warm uppercase tracking-[0.3em] text-xs mb-3">Chapter 01</p>
            <h2 className="font-display text-4xl md:text-5xl text-cinema-mist">Video Scenes</h2>
          </div>
          <Link
            href="/scenes"
            className="hidden md:inline-block text-cinema-warm hover:text-cinema-gold transition-colors text-sm uppercase tracking-widest"
          >
            View All →
          </Link>
        </div>

        {featuredScenes.length === 0 ? (
          <p className="text-cinema-fog italic">No scenes available yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredScenes.map((scene) => (
              <SceneCard key={scene.id} scene={scene} />
            ))}
          </div>
        )}

        <div className="mt-10 md:hidden text-center">
          <Link href="/scenes" className="text-cinema-warm hover:text-cinema-gold transition-colors text-sm uppercase tracking-widest">
            View All Scenes →
          </Link>
        </div>
      </section>

      <section className="bg-cinema-dark border-y border-cinema-gray">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between mb-12 border-b border-cinema-gray pb-6">
            <div>
              <p className="text-cinema-warm uppercase tracking-[0.3em] text-xs mb-3">Chapter 02</p>
              <h2 className="font-display text-4xl md:text-5xl text-cinema-mist">Visual Styles</h2>
            </div>
            <Link
              href="/styles"
              className="hidden md:inline-block text-cinema-warm hover:text-cinema-gold transition-colors text-sm uppercase tracking-widest"
            >
              View All →
            </Link>
          </div>

          {featuredStyles.length === 0 ? (
            <p className="text-cinema-fog italic">No visual styles available yet.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredStyles.map((style) => (
                <StyleCard key={style.id} style={style} />
              ))}
            </div>
          )}

          <div className="mt-10 md:hidden text-center">
            <Link href="/styles" className="text-cinema-warm hover:text-cinema-gold transition-colors text-sm uppercase tracking-widest">
              View All Styles →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}