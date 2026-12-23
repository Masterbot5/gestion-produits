import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { Produit } from '../../models/produit.model';
import { ProduitService } from '../../services/produit';


@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-details-produit',
  styleUrl: './details-produit.css',
  templateUrl: './details-produit.html',
})
export class DetailsProduit {
  private route = inject(ActivatedRoute);
  private service = inject(ProduitService);
  produit = signal<Produit | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    //this.produit = this.service.obtenirParId(id);
    this.obtenirProduitParId(id);
  }

  obtenirProduitParId(id: number) : void {
    this.service.obtenirParId(id).subscribe(
      (produit) => {
        this.produit.set(produit);
        console.log('Produit obtenu par ID :', this.produit);
      }
    );
  }

}
