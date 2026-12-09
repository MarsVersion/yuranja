import { EditorialDocument } from '../components/EditorialDocument'
import {
  ANGELS_AND_MARA_PATH,
  ANOTHER_BIENNALE_PATH,
  BANGKOK_JEWELS_PATH,
  SACRED_MOUNTAIN_PATH,
} from '../data/editorial/bangkokSeries.js'
import { getEditorialByPath } from '../data/editorial/documents.js'

export const ANOTHER_BIENNALE_ARTICLE_PATH = ANOTHER_BIENNALE_PATH
export const ANGELS_AND_MARA_ARTICLE_PATH = ANGELS_AND_MARA_PATH
export const BANGKOK_JEWELS_ARTICLE_PATH = BANGKOK_JEWELS_PATH
export const SACRED_MOUNTAIN_ARTICLE_PATH = SACRED_MOUNTAIN_PATH

export function AnotherBiennaleArticle() {
  return <EditorialDocument document={getEditorialByPath(ANOTHER_BIENNALE_PATH)} imageClassName="w-full" />
}

export function AngelsAndMaraArticle() {
  return <EditorialDocument document={getEditorialByPath(ANGELS_AND_MARA_PATH)} imageClassName="w-full" />
}

export function BangkokJewelsArticle() {
  return <EditorialDocument document={getEditorialByPath(BANGKOK_JEWELS_PATH)} imageClassName="w-full" />
}

export function SacredMountainArticle() {
  return <EditorialDocument document={getEditorialByPath(SACRED_MOUNTAIN_PATH)} imageClassName="w-full" />
}
