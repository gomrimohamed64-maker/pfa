import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';
import { Adherant } from '../Entite/Adherant.entite';
import Swal from 'sweetalert2';

@Component({
    selector: 'app-profile',
    templateUrl: './profile.component.html',
    styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
    profileForm: FormGroup;
    currentUser: any;
    selectedFile: string = '';
    userImage: string = 'assets/img/user-placeholder.png';

    constructor(
        private fb: FormBuilder,
        private service: CrudService,
        private router: Router
    ) {
        this.profileForm = this.fb.group({
            nom: ['', Validators.required],
            prenom: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            telephone: ['', Validators.required],
            adresse: ['', Validators.required],
            mdp: [''] // Password optional on update
        });
    }

    ngOnInit(): void {
        if (!this.service.isLoggedIn()) {
            this.router.navigate(['/login']);
            return;
        }

        const user = this.service.userDetails();
        if (user && user.id) {
            this.service.getAdherantById(user.id).subscribe((data: Adherant) => {
                this.currentUser = data;
                this.profileForm.patchValue({
                    nom: data.nom,
                    prenom: data.prenom,
                    email: data.email,
                    telephone: data.telephone,
                    adresse: data.adresse
                });
                if (data.image) {
                    this.userImage = data.image;
                    this.selectedFile = data.image; // Keep existing image if not changed
                }
            });
        }
    }

    onFileSelected(event: any) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e: any) => {
                this.selectedFile = e.target.result;
                this.userImage = this.selectedFile; // Preview
            };
            reader.readAsDataURL(file);
        }
    }

    updateProfile() {
        if (this.profileForm.invalid) {
            Swal.fire('Erreur', 'Veuillez vérifier les champs du formulaire', 'error');
            return;
        }

        const formValues = this.profileForm.value;
        const updatedUser: Adherant = {
            id: this.currentUser.id,
            nom: formValues.nom,
            prenom: formValues.prenom,
            email: formValues.email,
            telephone: formValues.telephone,
            adresse: formValues.adresse,
            image: this.selectedFile
        };

        // Only update password if provided
        if (formValues.mdp) {
            updatedUser.mdp = formValues.mdp;
        } else {
            // If empty, do not include it.
            // Since updatedUser is typed as Adherant with optional mdp, 
            // we can just NOT assign it, but we already assigned it in object literal (missing).
            // Actually, in the object literal above, I didn't verify if `mdp` is mandatory in Adherant interface.
            // It is `public mdp?: String`. So it is optional.
            // So simply NOT adding it to the object literal is enough if I construct it carefully.
            // But I constructed it with properties.
        }

        // Let's reconstruction updatedUser cleanly
        const finalUser: Adherant = {
            id: this.currentUser.id,
            nom: formValues.nom,
            prenom: formValues.prenom,
            email: formValues.email,
            telephone: formValues.telephone,
            adresse: formValues.adresse,
            image: this.selectedFile
        };

        if (formValues.mdp) {
            finalUser.mdp = formValues.mdp;
        }

        this.service.updateAdherant(this.currentUser.id, finalUser).subscribe(
            (res) => {
                Swal.fire('Succès', 'Profil mis à jour avec succès', 'success').then(() => {
                    this.router.navigate(['/']);
                });
            },
            (err) => {
                console.error(err);
                Swal.fire('Erreur', 'Erreur lors de la mise à jour', 'error');
            }
        );
    }
}
