import type { ImageMetadata } from "astro";
import sarahImg from "../assets/images/profil/sarah.webp";
import thomasImg from "../assets/images/profil/thomas.webp";

const SITE_URL = "https://bytemeuh.phildaiguille.fr";

export interface Author {
  slug: string;
  name: string;
  jobTitle: string;
  /** Bio courte affichée sous le nom (byline, cartes). */
  short: string;
  /** Bio longue affichée sur la page auteur (personnage fictif, à présenter comme tel). */
  bio: string;
  /** Meta description concise (70-200 caractères) pour le <head>. */
  metaDescription: string;
  image: ImageMetadata;
  /** URL absolue stable de la photo (og:image). */
  imageUrl: string;
}

export const authors: Record<string, Author> = {
  "sarah-martin": {
    slug: "sarah-martin",
    name: "Sarah Martin",
    jobTitle: "Personnage éditorial des recettes Bytemeuh",
    short: "Personnage fictif — recettes",
    bio: "Sarah Martin est le personnage éditorial qui signe les recettes de Bytemeuh. Elle donne une voix à une cuisine accessible à la maison, avec un faible pour les associations végétales riches en umami.\n\nSon univers : les cuisines du monde revisitées avec des produits de saison — ramen, currys, bao buns ou risottos — sans matériel spécifique. Les légumes, les légumineuses et les céréales complètes y tiennent une grande place, sans exclure la viande.\n\nChaque fiche recette détaille les ingrédients, les étapes, des valeurs nutritionnelles estimées et les réponses aux questions fréquentes.",
    metaDescription:
      "Sarah Martin, personnage éditorial fictif de Bytemeuh, signe les recettes du site : cuisine du monde, végétal et plats accessibles à la maison.",
    image: sarahImg,
    imageUrl: `${SITE_URL}/assets/images/profil/sarah.webp`,
  },
  "thomas-dupont": {
    slug: "thomas-dupont",
    name: "Thomas Dupont",
    jobTitle: "Personnage éditorial des articles Bytemeuh",
    short: "Personnage fictif — articles",
    bio: "Thomas Dupont est le personnage éditorial qui signe les articles de fond de Bytemeuh : agriculture durable, technologie alimentaire, histoire et traditions culinaires.\n\nSon fil rouge : la place de la technologie dans l'alimentation, de l'agriculture de précision à l'élevage connecté, en passant par les applications de nutrition et les équipements de cuisine intelligents, avec leurs bénéfices, leurs limites et leurs coûts.",
    metaDescription:
      "Thomas Dupont, personnage éditorial fictif de Bytemeuh, signe les articles sur l'agriculture durable, la technologie alimentaire et les traditions.",
    image: thomasImg,
    imageUrl: `${SITE_URL}/assets/images/profil/thomas.webp`,
  },
};

export const SITE_URL_EXPORT = SITE_URL;

/** Auteur par défaut selon la collection quand aucun auteur nommé n'est défini. */
const DEFAULT_BY_COLLECTION: Record<"articles" | "recettes", string> = {
  articles: "thomas-dupont",
  recettes: "sarah-martin",
};

/**
 * Résout une chaîne `author` de frontmatter vers un profil Author.
 * - Si la chaîne correspond à un nom connu, renvoie ce profil.
 * - Sinon (ex. "Bytemeuh Farm"), renvoie l'auteur par défaut de la collection.
 */
export function resolveAuthor(
  authorName: string | undefined,
  collection: "articles" | "recettes",
): Author {
  if (authorName) {
    const match = Object.values(authors).find(
      (a) =>
        a.name.toLowerCase() === authorName.toLowerCase() ||
        a.slug === authorName.toLowerCase().replace(/\s+/g, "-"),
    );
    if (match) return match;
  }
  return authors[DEFAULT_BY_COLLECTION[collection]];
}

export function authorUrl(author: Author): string {
  return `${SITE_URL}/auteurs/${author.slug}/`;
}
