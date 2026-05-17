import Link from 'next/link'
import { VisualStyle } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function StyleCard({ style }: { style: VisualStyle }) {
  const referenceImage = style.metadata?.reference_image
  const name = getMetafieldValue(style.metadata?.name) || style.title
  const description = getMetafieldValue(style.metadata?.description)

  return (
    <Link
      href={`/styles/${style.slug}`}
      className="group block bg-cinema-black border border-cinema-gray hover:border-cinema-warm transition-all duration-500 overflow-hidden"
    >
      <div className="relative aspect-[3/2] overflow-hidden film-grain">
        {referenceImage ? (
          <img
            src={`${referenceImage.imgix_url}?w=800&h=540&fit=crop&auto=format,compress`}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-cinema-gray to-cinema-dark" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-black/80 to-transparent" />
      </div>

      <div className="p-6">
        <p className="text-cinema-warm text-[10px] uppercase tracking-[0.3em] mb-2">Visual Style</p>
        <h3 className="font-display text-2xl text-cinema-mist group-hover:text-cinema-gold transition-colors mb-3">
          {name}
        </h3>
        {description && (
          <p className="text-cinema-fog text-sm leading-relaxed italic line-clamp-3">
            {description}
          </p>
        )}
      </div>
    </Link>
  )
}