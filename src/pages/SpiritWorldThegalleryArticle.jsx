import { EditorialDocument } from '../components/EditorialDocument'
import { getEditorialByPath } from '../data/editorial/documents.js'
import { SPIRIT_WORLD_THEGALLERY_PATH } from '../data/editorial/spiritWorldThegallery.js'

export const SPIRIT_WORLD_THEGALLERY_ARTICLE_PATH = SPIRIT_WORLD_THEGALLERY_PATH

export function SpiritWorldThegalleryArticle() {
  const document = getEditorialByPath(SPIRIT_WORLD_THEGALLERY_PATH)
  return <EditorialDocument document={document} imageClassName="w-full" />
}
