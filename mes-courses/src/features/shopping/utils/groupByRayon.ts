import { RAYON_ORDER } from '../constants';
import type { Article, RayonId } from '../types';

export type ArticleSection = {
  rayon: RayonId;
  data: Article[];
};

export function groupByRayon(articles: Article[]): ArticleSection[] {
  return RAYON_ORDER.map((rayon) => ({
    rayon,
    data: articles
      .filter((article) => article.rayon === rayon)
      .sort((a, b) => Number(a.coche) - Number(b.coche)),
  })).filter((section) => section.data.length > 0);
}