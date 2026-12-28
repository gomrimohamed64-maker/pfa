import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Annonces } from '../Entite/Annonces.entite';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-ajouterannonces',
  templateUrl: './ajouterannonces.component.html',
  styleUrls: ['./ajouterannonces.component.css']
})
export class AjouterAnnoncesComponent {
  userFile:any;
  message="";
  imagePath:any;
  imgURL:any;
  annoncesForm: FormGroup;
  adherantId:number;


  constructor(
    private services: CrudService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.annoncesForm = this.fb.group({
      nom: new FormControl('', [
        Validators.required,
        Validators.minLength(3)
      ]),
      description: new FormControl('', [
        Validators.required,
        Validators.minLength(3)
      ]),
      lieu: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$") // Only alphabetic characters
      ]),
      date: new FormControl('', [
        Validators.required
      ]),
      image: new FormControl('', [
        Validators.required
      ]),
    });
  }

  ngOnInit(): void {
    // Initialization code if needed
  }

  // Getters for form controls
  get nom() { return this.annoncesForm.get('nom'); }
  get description() { return this.annoncesForm.get('description'); }
  get lieu() { return this.annoncesForm.get('lieu'); }
  get date() { return this.annoncesForm.get('date'); }
  get image() { return this.annoncesForm.get('image'); }

  // Helper method to show error messages
  getErrorMessage(control: any, fieldName: string) {
    if (control.hasError('required')) {
      return `Le champ ${fieldName} est obligatoire`;
    }
    if (control.hasError('minlength')) {
      return `Le champ ${fieldName} doit contenir au moins ${control.errors.minlength.requiredLength} caractères`;
    }
    if (control.hasError('pattern')) {
      switch(fieldName) {
        case 'nom':
          return 'Seuls les caractères alphabétiques sont autorisés';
        default:
          return 'Format invalide';
      }
    }
    return '';
  }

  addNewAnnonce() {
    if (this.annoncesForm.invalid) {
      // Show specific error messages for each invalid field
      Object.keys(this.annoncesForm.controls).forEach(key => {
        const control = this.annoncesForm.get(key);
        if (control?.invalid) {
          const errorMessage = this.getErrorMessage(control, key);
          Swal.fire({
            icon: 'error',
            title: 'Champ invalide',
            text: errorMessage
          });
        }
      });
      return;
    }
const adherantId=this.services.userDetails().id;
this.adherantId=adherantId;
          console.log(adherantId);
    const data = this.annoncesForm.value;
    const annonce = new Annonces(undefined, data.nom, data.description, data.lieu, data.date,this.imgURL,this.adherantId);
          console.log(annonce);

    

    this.services.addAnnonce(annonce,adherantId).subscribe({
      next: (res) => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Annonce ajoutée avec succès !',
          timer: 2000,
          showConfirmButton: false
        }).then(() => {
          this.router.navigate(['/annonces']).then(() => {
            window.location.reload();
          });
        });
      },
      error: (err) => {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Une erreur s\'est produite lors de l\'ajout de l\'annonce'
        });
      }
    });
  }
    onSelectFile(event: any) {
  if (event.target.files.length > 0) {
    const file = event.target.files[0];
    this.userFile = file;
    var mimeType = event.target.files[0].type;
    if (mimeType.match(/image\/*/) == null) {
      this.message = 'Only images are supported.';
      return;
    }
    var reader = new FileReader();
    this.imagePath = file;
    reader.readAsDataURL(file);
    reader.onload = (_event) => {
      this.imgURL = reader.result;
    };
    }
  }
  }

