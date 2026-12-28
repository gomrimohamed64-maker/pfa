import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import Swal from 'sweetalert2';
import { Adherant } from '../Entite/Adherant.entite';

@Component({
  selector: 'app-registre',
  templateUrl: './registre.component.html',
  styleUrls: ['./registre.component.css']
})
export class RegistreComponent {
  adherantForm: FormGroup;


  constructor(
    private services: CrudService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.adherantForm = this.fb.group({
      nom: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$") // Only alphabetic characters
      ]),
      prenom: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$") // Only alphabetic characters
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9._%+-]+@gmail\\.com$') // Must end with @gmail.com
      ]),
      mdp: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern('^[a-zA-Z0-9]+$') // Alphanumeric
      ]),

      telephone: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern('^[0-9]+$') // uniquement chiffres
      ]),
      adresse: new FormControl('', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(100),
        Validators.pattern('^[a-zA-Z0-9 ]+$')
        // Alphanumeric


      ])


    });
  }

  ngOnInit(): void {
    // Initialization code if needed
  }

  // Getters for form controls
  get nom() { return this.adherantForm.get('nom'); }
  get prenom() { return this.adherantForm.get('prenom'); }
  get email() { return this.adherantForm.get('email'); }
  get mdp() { return this.adherantForm.get('mdp'); }
  get telephone() { return this.adherantForm.get('telephone'); }
  get adresse() { return this.adherantForm.get('adresse'); }

  // Helper method to show error messages
  getErrorMessage(control: any, fieldName: string) {
    if (control.hasError('required')) {
      return ` Le champ ${fieldName} est obligatoire`;
    }
    if (control.hasError('minlength')) {
      return `Le champ ${fieldName} doit contenir au moins ${control.errors.minlength.requiredLength} caractères`;
    }
    if (control.hasError('pattern')) {
      switch (fieldName) {
        case 'nom':
        case 'prenom':
          return 'Seuls les caractères alphabétiques sont autorisés';
        case 'email':
          return 'L\'email doit se terminer par @gmail.com';
        case 'mdp':
          return 'Le mot de passe doit contenir uniquement des caractères alphanumériques';
        case 'telephone':
          return 'le telephone est invalide';
        case 'adresse':
          return ' invalide adresse ';

        default:
          return 'Format invalide';
      }
    }
    return '';
  }

  // Image upload
  selectedFile: string = '';

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.selectedFile = e.target.result; // Base64 string
      };
      reader.readAsDataURL(file);
    }
  }

  addNewAdherant() {
    if (this.adherantForm.invalid) {
      // Show specific error messages for each invalid field
      Object.keys(this.adherantForm.controls).forEach(key => {
        const control = this.adherantForm.get(key);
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

    const data = this.adherantForm.value;
    const adherant = new Adherant(
      undefined,
      data.nom,
      data.prenom,
      data.email,
      data.mdp,
      data.telephone,
      data.adresse,
      this.selectedFile // Pass the image
    );

    this.services.addadherant(adherant).subscribe({
      next: (res) => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Adherant ajouté avec succès !',
          timer: 2000,
          showConfirmButton: false
        }).then(() => {
          this.router.navigate(['/login']).then(() => {
            window.location.reload();
          });
        });
      },
      error: (err) => {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Une erreur s\'est produite lors de l\'ajout de l\'adherant'
        });
      }
    });
  }
}
