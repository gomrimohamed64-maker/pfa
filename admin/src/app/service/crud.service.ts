import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { JwtHelperService } from '@auth0/angular-jwt';

import { Admin } from '../Entite/Admin.Entite';
import { Adherant } from '../Entite/Adherant.Entite';
import { Commentaire } from '../Entite/Commentaire.Entite';
import { Annonces } from '../Entite/Annonces.Entite';
import { Contact } from '../Entite/Contact.Entite';

@Injectable({
  providedIn: 'root'
})
export class CrudService {

  helper = new JwtHelperService();

  apiurl = "http://localhost:8081/api";
  loginUserUrl = "http://localhost:8081/api/Admin/login";

  constructor(private http: HttpClient) { }

  // ---- Shared admin image (real-time update) ----
  private adminImageSubject = new BehaviorSubject<string>('');
  adminImage$ = this.adminImageSubject.asObservable();

  updateAdminImage(image: string) {
    this.adminImageSubject.next(image);
  }

  // -------------------- Admin --------------------
  addadmin(admin: Admin) {
    return this.http.post<any>(this.apiurl + "/Admin", admin);
  }

  getadmin(): Observable<Admin[]> {
    return this.http.get<Admin[]>(this.apiurl + "/Admin");
  }

  onDeleteAdmin(id: number): Observable<any> {
    return this.http.delete(`${this.apiurl + "/Admin"}/${id}`);
  }

  updateAdmin(id: number, admin: Admin) {
    return this.http.put<any>(`${this.apiurl + "/Admin"}/${id}`, admin);
  }

  findAdminById(id: number): Observable<Admin> {
    return this.http.get<Admin>(`${this.apiurl + "/Admin"}/${id}`);
  }

  loginAdmin(admin: Admin) {
    return this.http.post<any>(this.loginUserUrl, admin);
  }

  // -------------------- Adherant --------------------
  addadherant(adherant: Adherant) {
    return this.http.post<any>(this.apiurl + "/Adherant", adherant);
  }

  getadherant(): Observable<Adherant[]> {
    return this.http.get<Adherant[]>(this.apiurl + "/Adherant");
  }

  onDeleteAdherant(id: number): Observable<any> {
    return this.http.delete(`${this.apiurl + "/Adherant"}/${id}`);
  }

  updateAdherant(id: number, adherant: Adherant) {
    return this.http.put<any>(`${this.apiurl + "/Adherant"}/${id}`, adherant);
  }

  findAdherantById(id: number): Observable<Adherant> {
    return this.http.get<Adherant>(`${this.apiurl + "/Adherant"}/${id}`);
  }

  // -------------------- Auth helpers --------------------
  userDetails() {
    let token: any = localStorage.getItem('myToken');
    let decodeToken = this.helper.decodeToken(token);
    return decodeToken?.data;
  }

  isLoggedIn() {
    return !!localStorage.getItem("myToken");
  }

  // -------------------- Commentaire --------------------
  getCommentaire(): Observable<Commentaire[]> {
    return this.http.get<Commentaire[]>(this.apiurl + "/Commentaire");
  }

  onDeleteCommentaire(id: number): Observable<any> {
    return this.http.delete(`${this.apiurl + "/Commentaire"}/${id}`);
  }

  // -------------------- Annonces --------------------
  getAnnonces(): Observable<Annonces[]> {
    return this.http.get<Annonces[]>(this.apiurl + "/Annonces");
  }

  onDeleteAnnonces(id: number): Observable<any> {
    return this.http.delete(`${this.apiurl + "/Annonces"}/${id}`);
  }

  // -------------------- Contact --------------------
  getContact(): Observable<Contact[]> {
    return this.http.get<Contact[]>(this.apiurl + "/Contact");
  }

  onDeleteContact(id: number): Observable<any> {
    return this.http.delete(`${this.apiurl + "/Contact"}/${id}`);
  }
  // ================== UPDATE (Modifier) ==================

  // Commentaire
  updateCommentaire(id: number, c: Commentaire): Observable<any> {
    return this.http.put<any>(`${this.apiurl + "/Commentaire"}/${id}`, c);
  }

  // Annonces
  updateAnnonces(id: number, a: Annonces): Observable<any> {
    return this.http.put<any>(`${this.apiurl + "/Annonces"}/${id}`, a);
  }

  // Contact
  updateContact(id: number, c: Contact): Observable<any> {
    return this.http.put<any>(`${this.apiurl + "/Contact"}/${id}`, c);
  }
  // ===== Admin Profile (connected admin) =====
  getCurrentAdmin(): Observable<Admin> {
    const id = this.userDetails()?.id; // حسب token متاعك
    return this.http.get<Admin>(`${this.apiurl + "/Admin"}/${id}`);
  }

  updateCurrentAdmin(admin: Admin): Observable<any> {
    const id = this.userDetails()?.id;
    return this.http.put<any>(`${this.apiurl + "/Admin"}/${id}`, admin);
  }
  changeAdminPassword(oldPassword: string, newPassword: string): Observable<any> {
    return this.http.put<any>(this.apiurl + "/Admin/change-password", { oldPassword, newPassword });
  }
  getCurrentAdherant(): Observable<Adherant> {
    const id = this.userDetails()?.id;
    return this.http.get<Adherant>(`${this.apiurl + "/Adherant"}/${id}`);
  }

  updateCurrentAdherant(adherant: Adherant): Observable<any> {
    const id = this.userDetails()?.id;
    return this.http.put<any>(`${this.apiurl + "/Adherant"}/${id}`, adherant);
  }

}