import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';
import { Subscription } from 'rxjs';

import { Contact } from '../Entite/Contact.Entite';
import { Commentaire } from '../Entite/Commentaire.Entite';
import { Annonces } from '../Entite/Annonces.Entite';
import { Admin } from '../Entite/Admin.Entite';

import Swal from 'sweetalert2';

type NotifItem = {
  type: 'contact' | 'commentaire' | 'annonce';
  title: string;
  time: Date;
};

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy {

  userDetails: any;
  adminImage: string = '';

  notifCount = 0;

  private lastContactsCount = 0;
  private lastCommentairesCount = 0;
  private lastAnnoncesCount = 0;

  notifs: NotifItem[] = [];

  private timer: any;
  private imageSub: Subscription;

  constructor(private service: CrudService, private router: Router) {
    this.userDetails = this.service.userDetails();
  }

  ngOnInit(): void {
    this.loadAdminImage();
    this.initCounts();

    // Subscribe to real-time image updates from other components
    this.imageSub = this.service.adminImage$.subscribe(img => {
      if (img) {
        this.adminImage = img;
      }
    });

    this.timer = setInterval(() => {
      this.checkAllNotifications();
    }, 5000);
  }

  private loadAdminImage() {
    this.service.getCurrentAdmin().subscribe((admin: Admin) => {
      if (admin && admin.image) {
        this.adminImage = admin.image;
        this.service.updateAdminImage(admin.image);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);
    if (this.imageSub) this.imageSub.unsubscribe();
  }

  private initCounts() {
    this.service.getContact().subscribe((res: Contact[]) => {
      this.lastContactsCount = res.length;
    });

    this.service.getCommentaire().subscribe((res: Commentaire[]) => {
      this.lastCommentairesCount = res.length;
    });

    this.service.getAnnonces().subscribe((res: Annonces[]) => {
      this.lastAnnoncesCount = res.length;
    });

    this.notifCount = 0;
    this.notifs = [];
  }

  private checkAllNotifications() {
    this.service.getContact().subscribe((res: Contact[]) => {
      const newCount = res.length;
      if (newCount > this.lastContactsCount) {
        const diff = newCount - this.lastContactsCount;
        this.pushNotif('contact', `Nouveau contact (${diff})`);
        this.notifCount += diff;
      }
      this.lastContactsCount = newCount;
    });

    this.service.getCommentaire().subscribe((res: Commentaire[]) => {
      const newCount = res.length;
      if (newCount > this.lastCommentairesCount) {
        const diff = newCount - this.lastCommentairesCount;
        this.pushNotif('commentaire', `Nouveau commentaire (${diff})`);
        this.notifCount += diff;
      }
      this.lastCommentairesCount = newCount;
    });

    this.service.getAnnonces().subscribe((res: Annonces[]) => {
      const newCount = res.length;
      if (newCount > this.lastAnnoncesCount) {
        const diff = newCount - this.lastAnnoncesCount;
        this.pushNotif('annonce', `Nouvelle annonce (${diff})`);
        this.notifCount += diff;
      }
      this.lastAnnoncesCount = newCount;
    });
  }

  private pushNotif(type: NotifItem['type'], title: string) {
    this.notifs.unshift({ type, title, time: new Date() });
    if (this.notifs.length > 10) this.notifs = this.notifs.slice(0, 10);
  }

  clearNotif() {
    this.notifCount = 0;
    this.notifs = [];
  }

  logout() {
    localStorage.clear();
    sessionStorage.clear();

    this.router.navigate(['/']).then(() => {
      window.location.reload();
      setTimeout(() => {
        Swal.fire({
          icon: 'success',
          title: 'Déconnecté',
          text: 'Vous avez été déconnecté avec succès',
          timer: 1500,
          showConfirmButton: false
        });
      }, 100);
    });
  }
}