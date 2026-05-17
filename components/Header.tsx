import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-cinema-black/80 border-b border-cinema-gray">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="group">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🎬</span>
            <div>
              <p className="font-display text-cinema-mist text-lg leading-none group-hover:text-cinema-gold transition-colors">
                Cinematic
              </p>
              <p className="text-cinema-warm text-[10px] uppercase tracking-[0.3em] leading-none mt-1">
                Emotional Video
              </p>
            </div>
          </div>
        </Link>

        <nav className="flex items-center gap-6 md:gap-10">
          <Link
            href="/scenes"
            className="text-cinema-mist hover:text-cinema-gold transition-colors text-sm uppercase tracking-widest"
          >
            Scenes
          </Link>
          <Link
            href="/styles"
            className="text-cinema-mist hover:text-cinema-gold transition-colors text-sm uppercase tracking-widest"
          >
            Styles
          </Link>
        </nav>
      </div>
    </header>
  )
}