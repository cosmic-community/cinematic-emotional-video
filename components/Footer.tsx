export default function Footer() {
  return (
    <footer className="border-t border-cinema-gray bg-cinema-dark mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 text-center">
        <p className="font-display text-cinema-mist text-2xl italic mb-2">
          "In silence, emotion finds its loudest voice."
        </p>
        <p className="text-cinema-fog text-xs uppercase tracking-[0.3em] mt-6">
          Cinematic Emotional Video · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}