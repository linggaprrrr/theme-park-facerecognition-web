export type AccuracyMode = 'high_accuracy' | 'balanced' | 'wide_search'

export type MatchLevel = 'best' | 'similar' | 'possible'

export interface MatchedPhoto {
  id: string
  url: string
  thumbnailUrl: string
  matchLevel: MatchLevel
  filename: string
  similarity?: number
  price?: number
  outletName?: string
  takenAt?: string
}

export interface SearchResult {
  photos: MatchedPhoto[]
}

export type AppScreen =
  | 'landing'
  | 'scan'
  | 'searching'
  | 'results'

export const MATCH_LABELS: Record<MatchLevel, string> = {
  best: 'Paling Cocok',
  similar: 'Mirip',
  possible: 'Mungkin Cocok',
}
