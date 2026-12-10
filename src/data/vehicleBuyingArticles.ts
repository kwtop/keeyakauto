import type {GuideImage, GuideLink} from './guideEditorial';
import {SPANISH, type SiteLocale} from '../i18n/locale';
import articles from './vehicleBuyingArticles.json';
import spanishArticles from './vehicleBuyingArticles.es.json';

export type GuideText = (string | {text: string; href: string} | {text: string; bold: true})[];

type ArticleBlock =
  | {type: 'paragraph'; text: GuideText}
  | {type: 'heading'; text: GuideText}
  | {type: 'quote'; paragraphs: GuideText[]}
  | {type: 'list'; items: GuideText[]; ordered?: boolean}
  | {type: 'table'; headings: GuideText[]; rows: GuideText[][]};

export type VehicleBuyingArticle = {
  slug: string;
  href: string;
  topic: string;
  title: string;
  seoTitle: string;
  description: string;
  reviewed: string;
  published?: string;
  image: GuideImage;
  intro: GuideText[];
  sections: {heading: string; blocks: ArticleBlock[]}[];
  sources: GuideLink[];
};

export const vehicleComparisonPath = '/guides/comparisons/';
export const vehicleBuyingArticles = articles as VehicleBuyingArticle[];
export const usedCarVerificationArticle = vehicleBuyingArticles.find(article => article.slug === 'verify-chinese-used-car-before-payment');

type ArticleTranslation = Pick<VehicleBuyingArticle, 'topic' | 'title' | 'seoTitle' | 'description' | 'intro' | 'sections' | 'sources'>;
const translations = spanishArticles as Record<string, ArticleTranslation | undefined>;

export function vehicleBuyingArticleFor(article: VehicleBuyingArticle, locale: SiteLocale): VehicleBuyingArticle {
  const translation = locale === SPANISH ? translations[article.slug] : undefined;
  return translation ? {...article, ...translation} : article;
}

export function vehicleBuyingArticlesFor(locale: SiteLocale): VehicleBuyingArticle[] {
  return vehicleBuyingArticles.map(article => vehicleBuyingArticleFor(article, locale));
}
