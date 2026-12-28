import { Component, OnInit } from '@angular/core';
import { CrudService } from 'src/app/service/crud.service';
import { Annonces } from '../../Entite/Annonces.Entite';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-list-annonces',
  templateUrl: './list-annonces.component.html',
  styleUrls: ['./list-annonces.component.css']
})
export class ListAnnoncesComponent implements OnInit {

  annonces: Annonces[] = [];
  filtered: Annonces[] = [];

  searchText = '';

  showEdit = false;
  selected: Annonces = new Annonces();

  constructor(private service: CrudService) { }

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.service.getAnnonces().subscribe((res: Annonces[]) => {
      this.annonces = res;
      this.filtered = res;
    });
  }

  search() {
    const t = this.searchText.toLowerCase().trim();

    if (!t) {
      this.filtered = this.annonces;
      return;
    }

    this.filtered = this.annonces.filter(a =>
      (a.nom || '').toLowerCase().includes(t) ||
      (a.lieu || '').toLowerCase().includes(t) ||
      (a.description || '').toLowerCase().includes(t) ||
      ((a.adherant?.nom || '') + ' ' + (a.adherant?.prenom || '')).toLowerCase().includes(t)
    );
  }

  delete(id?: number) {
    if (!id) return;

    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: "Cette annonce sera supprimée définitivement !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {

      if (result.isConfirmed) {

        this.service.onDeleteAnnonces(id).subscribe({
          next: () => {
            this.annonces = this.annonces.filter(x => x.id !== id);
            this.search();

            Swal.fire({
              icon: 'success',
              title: 'Supprimé !',
              text: 'L’annonce a été supprimée avec succès.',
              timer: 1500,
              showConfirmButton: false
            });
          },
          error: () => {
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Une erreur est survenue lors de la suppression.'
            });
          }
        });

      }
    });
  }

  openEdit(a: Annonces) {
    this.selected = { ...a };
    this.showEdit = true;
  }

  closeEdit() {
    this.showEdit = false;
  }

  saveEdit() {
    if (!this.selected.id) return;

    this.service.updateAnnonces(this.selected.id, this.selected).subscribe({
      next: () => {
        this.showEdit = false;
        this.load();

        Swal.fire({
          icon: 'success',
          title: 'Modifié !',
          text: 'Annonce mise à jour avec succès.',
          timer: 1500,
          showConfirmButton: false
        });
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'La mise à jour a échoué.'
        });
      }
    });
  }
}
