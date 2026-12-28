import { Component } from '@angular/core';
import { CrudService } from '../service/crud.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Commentaire } from '../Entite/Commentaire.entite';
import { Subject } from 'rxjs';
import Swal from 'sweetalert2';  // <-- Import SweetAlert

@Component({
  selector: 'app-detailsannonces',
  templateUrl: './detailsannonces.component.html',
  styleUrls: ['./detailsannonces.component.css']
})
export class DetailsannoncesComponent {
  IsloggedIn: boolean;

  isConnected = false;
  listComment: any = [];
  isComment: boolean = false;
  private _reflechComment = new Subject<void>();
  commentaire: Commentaire = {
    comment: ''
  };
  annonce: any = {};

  // Edit Comment State
  editingCommentId: number | null = null;
  editContent: string = '';

  constructor(
    private service: CrudService,
    private router: Router,
    private activateRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.getAnnonce();
    this.getListComment();
    this.IsloggedIn = this.service.isLoggedIn();
  }

  getAnnonce() {
    let id = this.activateRoute.snapshot.params['id'];
    this.service.getAnnonceByIdApi(id).subscribe((data: any) => {
      this.annonce = data;
      console.log(data);
    });
  }

  addComment() {
    let rq: any = {};
    rq.annoncesId = this.activateRoute.snapshot.params['id'];
    rq.adherantId = this.service.userDetails().id;
    rq.comment = this.commentaire;

    console.log(rq);

    this.service.addCommentaire(rq.adherantId, rq.annoncesId, this.commentaire).subscribe(
      (data: any) => {
        // Refresh comment list
        this._reflechComment.next();
        this.getListComment();

        // Clear the textarea
        this.commentaire.comment = '';

        // SweetAlert success message
        Swal.fire({
          title: 'Success!',
          text: ' Commentaire publié avec succès',
          icon: 'success',
          confirmButtonText: 'OK',
          timer: 2000,
          timerProgressBar: true
        });
      },
      (error) => {
        // SweetAlert error message
        Swal.fire({
          title: 'Error!',
          text: 'Impossible d’envoyer votre commentaire',
          icon: 'error',
          confirmButtonText: 'OK'
        });
      }
    );
  }

  getListComment() {
    let id = this.activateRoute.snapshot.params['id'];
    this.service.getTop3Commentaire(id).subscribe((data: any) => {
      this.listComment = data;
      this.isComment = data.length > 0;
      console.log('Comments data:', data);
      data.forEach((c: any, index: number) => {
        console.log(`Comment ${index} image length:`, c.adherant?.image?.length);
        console.log(`Comment ${index} image start:`, c.adherant?.image?.substring(0, 50));
      });
    });
  }

  isAuthor(comment: any): boolean {
    if (!this.IsloggedIn) return false;
    const currentUser = this.service.userDetails();
    return comment.adherant && currentUser && comment.adherant.id === currentUser.id;
  }

  startEdit(comment: any) {
    this.editingCommentId = comment.id;
    this.editContent = comment.comment;
  }

  cancelEdit() {
    this.editingCommentId = null;
    this.editContent = '';
  }

  saveEdit(comment: any) {
    if (!this.editContent.trim()) return;

    const updatedComment: Commentaire = {
      ...comment,
      comment: this.editContent
    };

    this.service.updateComment(comment.id, updatedComment).subscribe(
      (data) => {
        Swal.fire({
          title: 'Success!',
          text: 'Votre commentaire a été modifié avec succès..',
          icon: 'success',
          timer: 2000,
          timerProgressBar: true
        });
        this.getListComment(); // Refresh list to show updates
        this.cancelEdit();
      },
      (error) => {
        Swal.fire({
          title: 'Error!',
          text: 'Failed to update comment.',
          icon: 'error'
        });
      }
    );
  }
}

