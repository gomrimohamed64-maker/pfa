import { Component, OnInit } from '@angular/core';
import { CrudService } from 'src/app/service/crud.service';
import { Commentaire } from '../../Entite/Commentaire.Entite';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-list-commentaire',
  templateUrl: './list-commentaire.component.html',
  styleUrls: ['./list-commentaire.component.css']
})
export class ListCommentaireComponent implements OnInit {

  commentaires: Commentaire[] = [];
  filtered: Commentaire[] = [];
  loading = false;

  searchText = '';

  showEdit = false;
  selected: Commentaire = new Commentaire();

  constructor(private service: CrudService) { }

  ngOnInit(): void {
    this.load();
  }

  trackById(index: number, item: Commentaire) {
    return item.id ?? index;
  }

  load() {
    this.loading = true;
    this.service.getCommentaire().subscribe({
      next: (res: Commentaire[]) => {
        this.commentaires = res || [];
        this.filtered = res || [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur chargement commentaires:', err);
        this.loading = false;
        Swal.fire('Erreur', 'Impossible de charger les commentaires', 'error');
      }
    });
  }

  search() {
    const t = this.searchText.toLowerCase().trim();
    if (!t) {
      this.filtered = this.commentaires;
      return;
    }

    this.filtered = this.commentaires.filter(c => {
      const comment = (c.comment || '').toLowerCase();
      const adherant = ((c.adherant?.nom || '') + ' ' + (c.adherant?.prenom || '')).toLowerCase();
      const annonce = (c.annonces?.nom || '').toLowerCase();
      return comment.includes(t) || adherant.includes(t) || annonce.includes(t);
    });
  }

  deleteCommentaire(id?: number) {
    if (!id) return;

    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: 'Ce commentaire sera supprimé définitivement !',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6'
    }).then((result) => {
      if (result.isConfirmed) {

        this.service.onDeleteCommentaire(id).subscribe({
          next: () => {
            this.commentaires = this.commentaires.filter(x => x.id !== id);
            this.search();

            Swal.fire({
              icon: 'success',
              title: 'Supprimé !',
              text: 'Le commentaire a été supprimé.',
              timer: 1500,
              showConfirmButton: false
            });
          },
          error: (err) => {
            console.error('Erreur suppression commentaire:', err);
            Swal.fire('Erreur', 'La suppression a échoué', 'error');
          }
        });

      }
    });
  }

  openEdit(c: Commentaire) {
    this.selected = { ...c };
    this.showEdit = true;
  }

  closeEdit() {
    this.showEdit = false;
    this.selected = new Commentaire();
  }

  saveEdit() {
    if (!this.selected.id) return;

    this.service.updateCommentaire(this.selected.id, this.selected).subscribe({
      next: () => {
        this.showEdit = false;
        this.load();

        Swal.fire({
          icon: 'success',
          title: 'Modifié !',
          text: 'Commentaire mis à jour avec succès.',
          timer: 1500,
          showConfirmButton: false
        });
      },
      error: (err) => {
        console.error('Erreur update commentaire:', err);
        Swal.fire('Erreur', 'La mise à jour a échoué', 'error');
      }
    });
  }
}
