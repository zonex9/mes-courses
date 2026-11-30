/**
 * Ce fichier contient des constantes utilisées dans l'application, 
 * notamment les informations sur les rayons et les articles d'exemple.
 * contient: les noms visibles ("Fruits & légumes"), l'icône et les couleurs de chaque rayon.
 */

import type { Article, RayonId } from './types';

// L'ordre dans lequel les rayons s'affichent (comme dans le magasin)
export const RAYON_ORDER: RayonId[] = [
  'fruits-legumes',
  'boulangerie',
  'produits-frais',
];

// Les infos d'affichage de chaque rayon
export const RAYONS: Record<
  RayonId,
  { label: string; icon: string; color: string; bg: string }
> = {
  'fruits-legumes': {
    label: 'Fruits & légumes',
    icon: 'leaf-outline',
    color: '#2E7D5B',   // couleur de l'icône
    bg: '#DDEEE4',      // fond du carré derrière l'icône
  },
  boulangerie: {
    label: 'Boulangerie',
    icon: 'cafe-outline',
    color: '#D9822B',
    bg: '#FBE8D3',
  },
  'produits-frais': {
    label: 'Produits frais',
    icon: 'snow-outline',
    color: '#3A86B4',
    bg: '#DCEBF5',
  },
};

// Articles d'exemple pour le jour 1 (remplacés par AsyncStorage au jour 2)
export const MOCK_ARTICLES: Article[] = [
  { id: '1', nom: 'Pommes Gala', quantite: 6, unite: 'pièces', rayon: 'fruits-legumes', coche: false },
  { id: '2', nom: 'Avocats', quantite: 2, unite: 'pièces', rayon: 'fruits-legumes', coche: false },
  { id: '3', nom: 'Bananes', quantite: 1, unite: 'régime', rayon: 'fruits-legumes', coche: true },
  { id: '4', nom: 'Pain de campagne', quantite: 1, unite: 'pièce', rayon: 'boulangerie', coche: false },
  { id: '5', nom: 'Croissants', quantite: 4, unite: 'pièces', rayon: 'boulangerie', coche: true },
  { id: '6', nom: 'Lait demi-écrémé', quantite: 2, unite: 'bouteilles', rayon: 'produits-frais', coche: false },
  { id: '7', nom: 'Yaourts nature', quantite: 8, unite: 'pots', rayon: 'produits-frais', coche: false },
];