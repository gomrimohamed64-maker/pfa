import { Component } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Adherant } from '../Entite/Adherant.Entite';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-list-adherant',
  templateUrl: './list-adherant.component.html',
  styleUrls: ['./list-adherant.component.css']
})
export class ListAdherantComponent {

  listeAdherant: Adherant[] = [];
  filteredAdherants: Adherant[] = [];
  searchText: string = '';
  role: string;

  // Pagination
  currentPage: number = 1;
  pageSize: number = 5;
  totalPages: number = 1;

  constructor(private service: CrudService, private router: Router) { }

  ngOnInit(): void {
    this.role = localStorage.getItem("role") as string;
    this.chargerAdherants();
  }

  chargerAdherants() {
    this.service.getadherant().subscribe({
      next: (adherants) => {
        this.listeAdherant = adherants;
        this.applyFilter();
      },
      error: (err) => {
        console.error('Erreur lors du chargement des adhérants:', err);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Impossible de charger la liste des adhérants'
        });
      }
    });
  }

  applyFilter() {
    const term = this.searchText.toLowerCase().trim();
    if (term) {
      this.filteredAdherants = this.listeAdherant.filter(a =>
        (a.nom?.toLowerCase().includes(term)) ||
        (a.prenom?.toLowerCase().includes(term)) ||
        (a.email?.toLowerCase().includes(term)) ||
        (a.telephone?.toLowerCase().includes(term)) ||
        (a.adresse?.toLowerCase().includes(term))
      );
    } else {
      this.filteredAdherants = [...this.listeAdherant];
    }
    this.totalPages = Math.max(1, Math.ceil(this.filteredAdherants.length / this.pageSize));
    if (this.currentPage > this.totalPages) this.currentPage = 1;
  }

  get paginatedAdherants(): Adherant[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredAdherants.slice(start, start + this.pageSize);
  }

  get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  onSearchChange() {
    this.currentPage = 1;
    this.applyFilter();
  }

  DeleteAdherant(adherant: Adherant) {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Voulez-vous vraiment supprimer l'adhérant "${adherant.nom} ${adherant.prenom}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.onDeleteAdherant(adherant.id).subscribe({
          next: () => {
            this.listeAdherant = this.listeAdherant.filter(a => a.id !== adherant.id);
            this.applyFilter();
            Swal.fire({
              icon: 'success',
              title: 'Supprimé !',
              text: 'L\'adhérant a été supprimé avec succès.',
              timer: 2000,
              showConfirmButton: false
            });
          },
          error: (err) => {
            console.error('Erreur lors de la suppression:', err);
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Une erreur est survenue lors de la suppression de l\'adhérant.'
            });
          }
        });
      }
    });
  }
}