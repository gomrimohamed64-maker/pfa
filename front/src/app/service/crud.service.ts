import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Adherant } from '../Entite/Adherant.entite';
import { Contact } from '../Entite/Contact.entite';
import { Observable } from 'rxjs';
import { Annonces } from '../Entite/Annonces.entite';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Commentaire } from '../Entite/Commentaire.entite';

@Injectable({
  providedIn: 'root'
})
export class CrudService {
  helper = new JwtHelperService()


  apiurl = "http://localhost:8081/api";
  loginUserUrl = "http://localhost:8081/api/Adherant/login"

  constructor(private http: HttpClient) { }

  // Ajouter un adhérant
  addadherant(adherant: Adherant): Observable<any> {
    return this.http.post<any>(this.apiurl + "/Adherant", adherant);
  }

  // Ajouter un contact
  addContact(contact: Contact): Observable<any> {
    return this.http.post<any>(this.apiurl + "/Contact", contact);
  }
  loginAdherant(adherant: Adherant) {
    return this.http.post<any>(this.loginUserUrl, adherant);
  }
  getAnnonces(): Observable<Annonces[]> {
    return this.http.get<Annonces[]>(`${this.apiurl}/Annonces`);
  }
  addAnnonce(annonce: Annonces, adherantId: number): Observable<Annonces> {
    return this.http.post<Annonces>(`${this.apiurl}/Annonces/adherant/${adherantId}`, annonce);
  }
  userDetails() {
    let token: any = localStorage.getItem('myTokenAdherant'); //lire token
    let decodeToken = this.helper.decodeToken(token); //decoder token 
    return decodeToken.data; // retourner base associer a token 
  }
  isLoggedIn() {

    let token = localStorage.getItem("myTokenAdherant");

    if (token) {
      return true;
    } else {
      return false;
    }
  }



  getAnnonceByIdApi(id: number): Observable<Annonces[]> {
    return this.http.get<Annonces[]>(this.apiurl + "/Annonces/get-id/" + id);
  }

  addCommentaire(adherantId: number, annoncesId: number, commentaire: Commentaire) {
    return this.http.post<Commentaire>(`${this.apiurl}/Commentaire/adherent/${adherantId}/annonces/${annoncesId}`, commentaire)
  }
  getTop3Commentaire(id: any) {
    return this.http.get<any>(
      this.apiurl + "/Commentaire/get-top-3-by-annonce/" + id);
  }

  updateComment(id: number, comment: Commentaire): Observable<any> {
    return this.http.put<any>(`${this.apiurl}/Commentaire/${id}`, comment);
  }

  // New simplified update method for comment text only
  updateCommentText(id: number, text: string): Observable<any> {
    return this.http.put<any>(`${this.apiurl}/Commentaire/update-text/${id}`, { comment: text });
  }

  getAdherantById(id: number): Observable<Adherant> {
    return this.http.get<Adherant>(`${this.apiurl}/Adherant/${id}`);
  }

  updateAdherant(id: number, adherant: Adherant): Observable<Adherant> {
    return this.http.put<Adherant>(`${this.apiurl}/Adherant/${id}`, adherant);
  }
}
