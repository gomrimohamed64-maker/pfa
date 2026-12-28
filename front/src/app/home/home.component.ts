import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Annonce } from '../Entite/Annonce.entite';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  annonces: Annonce[] = [];
  latestAnnonces: Annonce[] = [];
  totalAnnonces: number = 0;

  // Search fields
  searchTerm: string = '';
  searchLieu: string = '';

  constructor(private service: CrudService, private router: Router) { }

  ngOnInit(): void {
    this.service.getAnnonces().subscribe({
      next: (data: any[]) => {
        this.annonces = data;
        this.totalAnnonces = data.length;
        this.latestAnnonces = data.slice(-6).reverse();
      },
      error: (err) => {
        console.error('Erreur chargement annonces', err);
      }
    });
  }

  // Search from hero bar
  search(): void {
    const query = (this.searchTerm + ' ' + this.searchLieu).trim();
    this.router.navigate(['/annonces'], { queryParams: { q: query } });
  }

  // Search by tag (popular keywords)
  searchByTag(tag: string): void {
    this.router.navigate(['/annonces'], { queryParams: { q: tag } });
  }

  // Search from modal
  searchModal(term: string, lieu: string): void {
    const query = (term + ' ' + lieu).trim();
    this.router.navigate(['/annonces'], { queryParams: { q: query } });
  }
}
