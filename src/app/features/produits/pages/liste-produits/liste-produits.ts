import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProduitService } from '../../services/produit';
import { Produit } from '../../models/produit.model';


@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-liste-produits',
  styleUrl: './liste-produits.css',
  templateUrl: './liste-produits.html',
})
export class ListeProduits implements OnInit {
  private service = inject(ProduitService);
  produits = signal<Produit[]>([]);
  recherche = signal('');
 

  ngOnInit(): void {
    this.obtenirListesProduits();
  } 


  produitsFiltres = computed(() => {
    const terme = this.recherche().trim().toLowerCase();
    if (!terme) return this.produits();
    return this.produits().filter(p =>
      p.nom.toLowerCase().includes(terme) ||
      p.reference.toLowerCase().includes(terme) ||
      p.categorie.toLowerCase().includes(terme)
    );
  });
 
  supprimer(id: number, nom: string): void {
    if (confirm(`Voulez-vous supprimer « ${nom} » ?`)) {
      this.service.supprimer(id).subscribe({
        next: () => this.obtenirListesProduits()
      });
    }
  }
 
  changerRecherche(valeur: string): void {
    this.recherche.set(valeur);
  }

   obtenirListesProduits(): void {
    this.service.obtenirListesProduits().subscribe(
      (produits) => {
        this.produits.set(produits);
        console.log('Liste des produits dans liste produits :', this.produits());
      }
    );
   } 
    

}

