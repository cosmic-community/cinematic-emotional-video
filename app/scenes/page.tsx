import { getVideoScenes } from '@/lib/cosmic'
import SceneCard from '@/components/SceneCard'

export const metadata = {
  title: 'Video Scenes | Cinematic Emotional Video',
}

export default async function ScenesPage() {
  const scenes = await getVideoScenes()

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-16 text-center max-w-3xl mx-auto">
        <p className="text-cinema-warm uppercase tracking-[0.3em] text-xs mb-4">The Collection</p>
        <h1 className="font-display text-5xl md:text-6xl text-cinema-mist mb-6">All Video Scenes</h1>
        <p className="text-cinema-fog leading-relaxed italic">
          Quiet moments. Slow breaths. Dim yellow light spilling through subway windows.
          Each scene is crafted to capture emotion in its most fragile form.
        </p>
      </div>

      {scenes.length === 0 ? (
        <p className="text-cinema-fog italic text-center">No scenes available yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {scenes.map((scene) => (
            <SceneCard key={scene.id} scene={scene} />
          ))}
        </div>
      )}
    </div>
  )
}