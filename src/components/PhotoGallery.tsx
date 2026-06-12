import type { MatchedPhoto } from '../types'
import { PhotoCard } from './PhotoCard'

interface PhotoGalleryProps {
  photos: MatchedPhoto[]
  selectedIds: Set<string>
  onToggle: (id: string) => void
}

export function PhotoGallery({ photos, selectedIds, onToggle }: PhotoGalleryProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {photos.map((photo) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          selected={selectedIds.has(photo.id)}
          onToggle={onToggle}
        />
      ))}
    </div>
  )
}
