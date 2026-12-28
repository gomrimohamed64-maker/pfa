import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';
import { Adherant } from '../Entite/Adherant.Entite';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-modifieradherant',
  templateUrl: './modifieradherant.component.html',
  styleUrls: ['./modifieradherant.component.css']
})
export class ModifieradherantComponent implements OnInit {

  id!: number;
  adherantForm!: FormGroup;

  constructor(
    private services: CrudService,
    private router: Router,
    private fb: FormBuilder,
    private rout: ActivatedRoute
  ) {

    let formControls = {

      nom: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
      ]),

      prenom: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
      ]),

      email: new FormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9._%+-]+@gmail\\.com$')
      ]),

      mdp: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern('^[a-zA-Z0-9]+$')
      ]),

      telephone: new FormControl('', [
        Validators.required,
        Validators.pattern('^[0-9]{8}$') // téléphone tunisien
      ]),

      adresse: new FormControl('', [
        Validators.required,
        Validators.minLength(5)
      ])
    };

    this.adherantForm = this.fb.group(formControls);
  }

  // ================= GETTERS =================
  get nom() { return this.adherantForm.get('nom'); }
  get prenom() { return this.adherantForm.get('prenom'); }
  get email() { return this.adherantForm.get('email'); }
  get mdp() { return this.adherantForm.get('mdp'); }
  get telephone() { return this.adherantForm.get('telephone'); }
  get adresse() { return this.adherantForm.get('adresse'); }

  // ============== MESSAGE ERREUR =================
  getErrorMessage(control: any, fieldName: string) {

    if (control.hasError('required')) {
      return `Le champ ${fieldName} est obligatoire`;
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
          return 'Mot de passe alphanumérique uniquement';
        case 'telephone':
          return 'Le numéro doit contenir 8 chiffres';
        default:
          return 'Format invalide';
      }
    }

    return '';
  }

  // ================= NG ON INIT =================
  ngOnInit(): void {
    let idEvent = this.rout.snapshot.params['id'];
    this.id = idEvent;

    this.services.findAdherantById(idEvent).subscribe({
      next: (result) => {
        this.adherantForm.patchValue({
          nom: result.nom,
          prenom: result.prenom,
          email: result.email,
          mdp: result.mdp,
          telephone: result.telephone,
          adresse: result.adresse
        });
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Impossible de charger les informations de l’adhérent'
        });
      }
    });
  }

  // ================= UPDATE =================
  updateAdherant() {

    if (this.adherantForm.invalid) {

      let errorMessages: string[] = [];

      Object.keys(this.adherantForm.controls).forEach(key => {
        const control = this.adherantForm.get(key);
        if (control?.invalid) {
          errorMessages.push(this.getErrorMessage(control, key));
        }
      });

      Swal.fire({
        icon: 'error',
        title: 'Champs invalides',
        html: errorMessages.join('<br>')
      });
      return;
    }

    let data = this.adherantForm.value;

    let adherant = new Adherant(
      this.id,
      data.nom,
      data.prenom,
      data.email,
      data.mdp,
      data.telephone,
      data.adresse
    );

    this.services.updateAdherant(this.id, adherant).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Adhérent modifié avec succès',
          timer: 2000,
          showConfirmButton: false
        }).then(() => {
          this.router.navigate(['/listadherant']).then(() => {
            window.location.reload();
          });
        });
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Erreur lors de la modification'
        });
      }
    });
  }
}
