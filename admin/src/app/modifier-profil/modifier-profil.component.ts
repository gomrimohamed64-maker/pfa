import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Admin } from '../Entite/Admin.Entite';
import { CrudService } from '../service/crud.service';

@Component({
    selector: 'app-modifier-profil',
    templateUrl: './modifier-profil.component.html',
    styleUrls: ['./modifier-profil.component.css']
})
export class ModifierProfilComponent implements OnInit {

    admin: Admin = new Admin();
    adminEdit: Admin = new Admin();
    imagePreview: string = '';

    constructor(private service: CrudService, private router: Router) { }

    ngOnInit(): void {
        this.loadAdmin();
    }

    loadAdmin() {
        this.service.getCurrentAdmin().subscribe((res: Admin) => {
            this.admin = res;
            this.adminEdit = { ...res };
            if (res.image) {
                this.imagePreview = res.image;
            }
        });
    }

    onFileSelected(event: any) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = () => {
                this.imagePreview = reader.result as string;
                this.adminEdit.image = reader.result as string;
            };
            reader.readAsDataURL(file);
        }
    }

    saveProfile() {
        this.service.updateCurrentAdmin(this.adminEdit).subscribe({
            next: () => {
                // Broadcast image change to header immediately
                if (this.adminEdit.image) {
                    this.service.updateAdminImage(this.adminEdit.image);
                }
                Swal.fire({
                    icon: 'success',
                    title: 'Modifié !',
                    text: 'Profil mis à jour avec succès',
                    timer: 1800,
                    showConfirmButton: false
                }).then(() => {
                    this.router.navigate(['/home']);
                });
            },
            error: () => {
                Swal.fire({
                    icon: 'error',
                    title: 'Erreur',
                    text: "Impossible de modifier le profil. Réessayez."
                });
            }
        });
    }
}
