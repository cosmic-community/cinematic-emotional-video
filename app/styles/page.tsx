import { getVisualStyles } from '@/lib/cosmic'
import StyleCard from '@/components/StyleCard'

export const metadata = {
  title: 'Visual Styles | Cinematic Emotional Video',
}

export default async function StylesPage() {
  const styles = await getVisualStyles()

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <p className="text-cinema-warm uppercase tracking-[0.3em] text-xs mb-4">The Palette</p>
        <h1 className="font-display text-5xl md:text-6xl text-cinema-mist mb-6">Visual Styles</h1>
        <p className="text-cinema-fog leading-relaxed italic">
          Moody color grading. Soft dim yellow tones. Each style defines a feeling —
          a language the camera speaks before a single word is heard.
        </p>
      </div>

      {styles.length === 0 ? (
        <p className="text-cinema-fog italic text-center">No styles available yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {styles.map((style) => (
            <StyleCard key={style.id} style={style} />
          ))}
        </div>
      )}
    </div>
  )
}