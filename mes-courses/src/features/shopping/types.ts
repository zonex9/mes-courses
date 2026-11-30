/*
*Avant d'afficher des articles, on décrit à quoi ressemble un article : quels champs il a, de quel type. 
*TypeScript pourra alors te prévenir si tu te trompes (par exemple si tu écris quantite: "six" au lieu de 6).
*/
export type RayonId = 'fruits-legumes' | 'boulangerie' | 'produits-frais';

export type Article = {
  id: string;          // identifiant unique de l'article
  nom: string;         // "Pommes Gala"
  quantite: number;    // 6
  unite: string;       // "pièces", "bouteilles"...
  rayon: RayonId;      // dans quel rayon il se trouve
  coche: boolean;      // true = déjà dans le caddie
};