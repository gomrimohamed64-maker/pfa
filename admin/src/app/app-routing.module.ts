import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AjouteradminComponent } from './ajouteradmin/ajouteradmin.component';
import { ListAdminComponent } from './list-admin/list-admin.component';
import { ListAdherantComponent } from './list-adherant/list-adherant.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { AuthGuard } from './service/Auth.service';
import { ModifieradminComponent } from './modifieradmin/modifieradmin.component';
import { ModifieradherantComponent } from './modifieradherant/modifieradherant.component';
import { ListCommentaireComponent } from './pages/list-commentaire/list-commentaire.component';
import { ListAnnoncesComponent } from './pages/list-annonces/list-annonces.component';
import { ContactAdminComponent } from './pages/contact-admin/contact-admin.component';
import { ModifierProfilComponent } from './modifier-profil/modifier-profil.component';


const routes: Routes = [
  { path: 'ajouteradmin', component: AjouteradminComponent, canActivate: [AuthGuard] },
  { path: 'listadmin', component: ListAdminComponent, canActivate: [AuthGuard] },
  { path: 'listadherant', component: ListAdherantComponent, canActivate: [AuthGuard] },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'modfieradmin/:id', component: ModifieradminComponent, canActivate: [AuthGuard] },
  { path: 'modfieradherant/:id', component: ModifieradherantComponent, canActivate: [AuthGuard] },
  { path: 'list-commentaire', component: ListCommentaireComponent },
  { path: 'list-annonces', component: ListAnnoncesComponent },
  { path: 'contact-admin', component: ContactAdminComponent },
  { path: 'modifier-profil', component: ModifierProfilComponent, canActivate: [AuthGuard] },

  { path: '', component: LoginComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
