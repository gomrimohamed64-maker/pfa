import { Component } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Admin } from '../Entite/Admin.Entite';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-list-admin',
  templateUrl: './list-admin.component.html',
  styleUrls: ['./list-admin.component.css']
})
export class ListAdminComponent {

  listeAdmin: Admin[] = [];
  filteredAdmins: Admin[] = [];
  searchText: string = '';
  role: string;

  // Pagination
  currentPage: number = 1;
  pageSize: number = 5;
  totalPages: number = 1;

  constructor(private service: CrudService, private router: Router) { }

  ngOnInit(): void {
    this.role = localStorage.getItem("role") as string;
    this.chargerAdmins();
  }

  chargerAdmins() {
    this.service.getadmin().subscribe({
      next: (admins) => {
        this.listeAdmin = admins;
        this.applyFilter();
      },
      error: (err) => {
        console.error('Erreur lors du chargement des administrateurs:', err);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Impossible de charger la liste des administrateurs'
        });
      }
    });
  }

  applyFilter() {
    const term = this.searchText.toLowerCase().trim();
    if (term) {
      this.filteredAdmins = this.listeAdmin.filter(a =>
        (a.nom?.toLowerCase().includes(term)) ||
        (a.prenom?.toLowerCase().includes(term)) ||
        (a.email?.toLowerCase().includes(term)) ||
        (a.role?.toLowerCase().includes(term))
      );
    } else {
      this.filteredAdmins = [...this.listeAdmin];
    }
    this.totalPages = Math.max(1, Math.ceil(this.filteredAdmins.length / this.pageSize));
    if (this.currentPage > this.totalPages) this.currentPage = 1;
  }

  get paginatedAdmins(): Admin[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredAdmins.slice(start, start + this.pageSize);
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

  DeleteAdmin(admin: Admin) {
    if (admin.role === 'superadmin') {
      Swal.fire({
        icon: 'error',
        title: 'Action non autorisée',
        text: 'Impossible de supprimer un super administrateur'
      });
      return;
    }

    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Voulez-vous vraiment supprimer l'administrateur "${admin.nom} ${admin.prenom}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.onDeleteAdmin(admin.id).subscribe({
          next: () => {
            this.listeAdmin = this.listeAdmin.filter(a => a.id !== admin.id);
            this.applyFilter();
            Swal.fire({
              icon: 'success',
              title: 'Supprimé !',
              text: 'L\'administrateur a été supprimé avec succès.',
              timer: 2000,
              showConfirmButton: false
            });
          },
          error: (err) => {
            console.error('Erreur lors de la suppression:', err);
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Une erreur est survenue lors de la suppression de l\'administrateur.'
            });
          }
        });
      }
    });
  }
}