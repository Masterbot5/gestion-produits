import { inject, Injectable } from '@angular/core';
import { Produit, ProduitPayload } from '../models/produit.model'
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ProduitService {

  private apiUrl = environment.apiUrl;
  private httpClient = inject(HttpClient);

  obtenirListesProduits() {
    return this.httpClient.get<Produit[]>(`${this.apiUrl}/produits`);
  }

  obtenirParId(id: number) {
    return this.httpClient.get<Produit>(`${this.apiUrl}/produits/${id}`);
  }

  ajouter(payload: ProduitPayload) {
    return this.httpClient.post<Produit>(`${this.apiUrl}/produits`, payload);
  }

  modifier(id: number, payload: ProduitPayload) {
    return this.httpClient.put<Produit>(`${this.apiUrl}/produits/${id}`, payload);
  }

  supprimer(id: number) {
    return this.httpClient.delete<void>(`${this.apiUrl}/produits/${id}`);
  }
}
