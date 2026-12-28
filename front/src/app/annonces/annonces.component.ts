import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Annonces } from '../Entite/Annonces.entite';
import { Annonce } from '../Entite/Annonce.entite';

@Component({
  selector: 'app-annonces',
  templateUrl: './annonces.component.html',
  styleUrls: ['./annonces.component.css']
})
export class AnnoncesComponent implements OnInit {

  annonces: Annonce[] = [];
  filteredAnnonces: Annonce[] = [];
  // Search properties
  searchTerm: string = '';
  searchLieu: string = '';

  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 3;

  constructor(private service: CrudService, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.getAnnonces();

    // Listen to query params changes
    this.route.queryParams.subscribe(params => {
      if (params['q']) {
        this.searchTerm = params['q'];
        // If data is already loaded, filter immediately
        if (this.annonces.length > 0) {
          this.onSearch();
        }
      }
    });
  }

  getAnnonces(): void {
    this.service.getAnnonces().subscribe({
      next: (data: Annonces[]) => {
        this.annonces = data;
        this.filteredAnnonces = data;
        console.log('Annonces chargées :', data);

        // If we already have a search term from URL (race condition handled), filter now
        if (this.searchTerm) {
          this.onSearch();
        }
      },
      error: (error) => {
        console.error('Erreur lors du chargement des annonces', error);
      }
    });
  }

  onSearch(): void {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      this.filteredAnnonces = this.annonces;
    } else {
      this.filteredAnnonces = this.annonces.filter(a =>
        (a.nom && a.nom.toLowerCase().includes(term)) ||
        (a.lieu && a.lieu.toLowerCase().includes(term)) ||
        (a.description && a.description.toLowerCase().includes(term))
      );
    }
    this.currentPage = 1; // reset to first page on search
  }

  // Called by the Modal Search button
  performGlobalSearch(): void {
    const query = (this.searchTerm + ' ' + this.searchLieu).trim();
    // Update URL with query params
    this.router.navigate(['/annonces'], { queryParams: { q: query } });
  }

  // Pagination helpers
  get totalPages(): number {
    return Math.ceil(this.filteredAnnonces.length / this.itemsPerPage);
  }

  get paginatedAnnonces(): Annonce[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredAnnonces.slice(start, start + this.itemsPerPage);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  previousPage(): void {
    this.goToPage(this.currentPage - 1);
  }

  nextPage(): void {
    this.goToPage(this.currentPage + 1);
  }
}
