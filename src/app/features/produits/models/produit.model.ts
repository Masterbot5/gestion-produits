export interface Produit {
  id: number;
  nom: string;
  reference: string;
  description: string;
  prixAchat: number;
  prixVente: number;
  quantite: number;
  seuilAlerte: number;
  categorie: string;
  statut: 'ACTIF' | 'INACTIF';
}
export type ProduitPayload = Omit<Produit, 'id'>;
