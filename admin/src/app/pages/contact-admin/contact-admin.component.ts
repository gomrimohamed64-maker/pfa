import { Component, OnDestroy, OnInit } from '@angular/core';
import { CrudService } from 'src/app/service/crud.service';
import { Contact } from '../../Entite/Contact.Entite';
import { Admin } from '../../Entite/Admin.Entite';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contact-admin',
  templateUrl: './contact-admin.component.html',
  styleUrls: ['./contact-admin.component.css']
})
export class ContactAdminComponent implements OnInit, OnDestroy {

  contacts: Contact[] = [];
  filtered: Contact[] = [];
  searchText = '';

  showEdit = false;
  selected: Contact = new Contact();

  admin: Admin = new Admin();
  showAdminEdit = false;
  adminEdit: Admin = new Admin();

  notifCount = 0;
  lastCount = 0;
  private timer: any;

  constructor(private service: CrudService) { }

  ngOnInit(): void {
    this.load();
    this.loadAdmin();

    this.timer = setInterval(() => {
      this.checkNotifications();
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
  }

  load() {
    this.service.getContact().subscribe((res: Contact[]) => {
      this.contacts = res;
      this.filtered = res;
      this.lastCount = res.length;
      this.notifCount = 0;
    });
  }

  search() {
    const t = this.searchText.toLowerCase().trim();
    if (!t) {
      this.filtered = this.contacts;
      return;
    }

    this.filtered = this.contacts.filter(m =>
      (m.nom || '').toLowerCase().includes(t) ||
      (m.email || '').toLowerCase().includes(t) ||
      (m.sujet || '').toLowerCase().includes(t) ||
      (m.msg || '').toLowerCase().includes(t)
    );
  }

  delete(id?: number) {
    if (!id) return;

    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: 'Ce message sera supprimé définitivement !',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler',
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6'
    }).then((result) => {
      if (result.isConfirmed) {

        this.service.onDeleteContact(id).subscribe(() => {
          this.contacts = this.contacts.filter(x => x.id !== id);
          this.search();

          Swal.fire({
            icon: 'success',
            title: 'Supprimé !',
            text: 'Le message a été supprimé.',
            timer: 1500,
            showConfirmButton: false
          });
        });

      }
    });
  }

  openEdit(m: Contact) {
    this.selected = { ...m };
    this.showEdit = true;
  }

  closeEdit() {
    this.showEdit = false;
  }

  saveEdit() {
    if (!this.selected.id) return;

    this.service.updateContact(this.selected.id, this.selected).subscribe(() => {
      this.showEdit = false;
      this.load();

      Swal.fire({
        icon: 'success',
        title: 'Modifié !',
        text: 'Message mis à jour avec succès.',
        timer: 1500,
        showConfirmButton: false
      });
    });
  }

  loadAdmin() {
    this.service.findAdminById(1).subscribe((res: Admin) => {
      this.admin = res;
    });
  }

  openAdminEdit() {
    this.adminEdit = { ...this.admin };
    this.showAdminEdit = true;
  }

  closeAdminEdit() {
    this.showAdminEdit = false;
  }

  saveAdminEdit() {
    if (!this.adminEdit.id) return;

    this.service.updateAdmin(this.adminEdit.id, this.adminEdit).subscribe(() => {
      this.showAdminEdit = false;
      this.loadAdmin();

      Swal.fire({
        icon: 'success',
        title: 'Modifié !',
        text: 'Informations administrateur mises à jour.',
        timer: 1500,
        showConfirmButton: false
      });
    });
  }

  checkNotifications() {
    this.service.getContact().subscribe((res: Contact[]) => {
      const newCount = res.length;

      if (newCount > this.lastCount) {
        this.notifCount = newCount - this.lastCount;

        if (this.notifCount > 0) {
          Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'info',
            title: 'Nouveau message reçu',
            showConfirmButton: false,
            timer: 2000
          });
        }
      }

      this.lastCount = newCount;
    });
  }

  clearNotif() {
    this.notifCount = 0;
  }
}
