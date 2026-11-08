import { EditorialDocument } from '../components/EditorialDocument'
import { getEditorialByPath } from '../data/editorial/documents.js'
import { WHEN_SUNDAY_MUSEUM_LEAVES_THE_SCREEN_PATH } from '../data/editorial/whenSundayMuseumLeavesTheScreen.js'

export const WHEN_SUNDAY_MUSEUM_LEAVES_THE_SCREEN_ARTICLE_PATH =
  WHEN_SUNDAY_MUSEUM_LEAVES_THE_SCREEN_PATH

export function WhenSundayMuseumLeavesTheScreenArticle() {
  const document = getEditorialByPath(WHEN_SUNDAY_MUSEUM_LEAVES_THE_SCREEN_PATH)
  return <EditorialDocument document={document} imageClassName="w-full" />
}
