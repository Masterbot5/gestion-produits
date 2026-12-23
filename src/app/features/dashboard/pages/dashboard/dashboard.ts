import { Component, computed, inject,signal } from '@angular/core';
import { ProduitService } from '../../../produits/services/produit';
import { Produit } from '../../../produits/models/produit.model';


@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private produitService = inject(ProduitService);
    produits = signal<Produit[]>([]);

 
  totalProduits = computed(() => this.produits().length);
  stockFaible = computed(() =>
    this.produits().filter(p => p.quantite <= p.seuilAlerte).length
  );
  valeurStock = computed(() =>
    this.produits().reduce((total, p) => total + p.prixAchat * p.quantite, 0)
  );
 
  formaterMontant(montant: number): string {
    return new Intl.NumberFormat('fr-FR').format(montant) + ' FCFA';
  }
}

