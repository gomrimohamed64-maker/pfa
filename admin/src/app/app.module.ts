import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AjouteradminComponent } from './ajouteradmin/ajouteradmin.component';
import { LoginComponent } from './login/login.component';
import { MenuComponent } from './menu/menu.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ListAdminComponent } from './list-admin/list-admin.component';
import { ListAdherantComponent } from './list-adherant/list-adherant.component';
import { HomeComponent } from './home/home.component';
import { ModifieradminComponent } from './modifieradmin/modifieradmin.component';
import { ModifieradherantComponent } from './modifieradherant/modifieradherant.component';
import { ListCommentaireComponent } from './pages/list-commentaire/list-commentaire.component';
import { ListAnnoncesComponent } from './pages/list-annonces/list-annonces.component';
import { ContactAdminComponent } from './pages/contact-admin/contact-admin.component';
import { ModifierProfilComponent } from './modifier-profil/modifier-profil.component';





@NgModule({
  declarations: [
    AppComponent,
    AjouteradminComponent,

    LoginComponent,
    MenuComponent,
    HeaderComponent,
    FooterComponent,
    ListAdminComponent,
    ListAdherantComponent,
    HomeComponent,
    ModifieradminComponent,
    ModifieradherantComponent,
    ListCommentaireComponent,
    ListAnnoncesComponent,
    ContactAdminComponent,
    ModifierProfilComponent,




  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
