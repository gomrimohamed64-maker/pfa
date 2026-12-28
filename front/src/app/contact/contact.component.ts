import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Contact } from '../Entite/Contact.entite';
import Swal from 'sweetalert2';
 

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
 contactForm: FormGroup;
  msgCommande: string = '';
   constructor(
     private services: CrudService,
     private router: Router,
     private fb: FormBuilder
   ) {
     this.contactForm = this.fb.group({
      nom: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$") // Only alphabetic characters
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9._%+-]+@gmail\\.com$') // Must end with @gmail.com
      ]),
        telephone: new FormControl('', [
    Validators.required,
    Validators.minLength(3),
    Validators.pattern('^[0-9]+$') // uniquement chiffres
]),
       sujet: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern('^[a-zA-Z0-9]+$') // Alphanumeric
      ]),
       msg: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern('^[a-zA-Z0-9]+$') // Alphanumeric
      ]),
     });
   }
 
   // Getters for form controls
   get nom() { return this.contactForm.get('nom'); }
   get email() { return this.contactForm.get('email'); }
   get telephone() { return this.contactForm.get('telephone'); }
   get sujet() { return this.contactForm.get('sujet'); }
   get msg() { return this.contactForm.get('msg'); }
 
   // Helper method to show error msgs
    getErrorMessage(control: any, fieldName: string) {
    if (control.hasError('required')) {
      return ` Le champ ${fieldName} est obligatoire`;
    }
    if (control.hasError('minlength')) {
      return `Le champ ${fieldName} doit contenir au moins ${control.errors.minlength.requiredLength} caractères`;
    }
    if (control.hasError('pattern')) {
      switch(fieldName) {
        case 'nom':
          return 'Seuls les caractères alphabétiques sont autorisés';
        case 'email':
          return 'L\'email doit se terminer par @gmail.com';
        case 'sujet':
          return 'Le sujet doit contenir uniquement des caractères alphanumériques';
         case 'telephone':
          return 'le telephone est invalide';
        case 'msg':
          return ' invalide msg ';
        
        default:
          return 'Format invalide';
      }
    }
    return '';
  }
 
   addNewContact() {
     if (this.contactForm.invalid) {
       // Show specific error msgs for each invalid field
       Object.keys(this.contactForm.controls).forEach(key => {
         const control = this.contactForm.get(key);
         if (control?.invalid) {
           const errormsg = this.getErrorMessage(control, key);
           Swal.fire({
             icon: 'error',
             title: 'Champ invalide',
             text: errormsg
           });
         }
       });
       return;
     }
 
     const data = this.contactForm.value;
     console.log(data)
     const contact = new Contact(undefined, data.nom, data.email, data.telephone, data.sujet, data.msg);
 console.log(contact)
     this.services.addContact(contact).subscribe({
       next: (res) => {
         Swal.fire({
           icon: 'success',
           title: 'Succès',
           text: 'Votre msg a été ajouté avec succès !',
           timer: 2000,
           showConfirmButton: false
         }).then(() => {
           this.router.navigate(['/contact']).then(() => {
             window.location.reload();
           });
         });
       },
       error: (err) => {
         console.error(err);
         Swal.fire({
           icon: 'error',
           title: 'Erreur',
           text: 'Une erreur s\'est produite lors de l\'ajout du msg.'
         });
       }
     });
   };


}