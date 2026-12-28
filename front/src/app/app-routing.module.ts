import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { LoginComponent } from './login/login.component';
import { RegistreComponent } from './registre/registre.component';
import { ContactComponent } from './contact/contact.component';
import { AnnoncesComponent } from './annonces/annonces.component';
import { AjouterAnnoncesComponent } from './ajouterannonces/ajouterannonces.component';
import { DetailsannoncesComponent } from './detailsannonces/detailsannonces.component';
import { ProfileComponent } from './profile/profile.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registre', component: RegistreComponent },
  { path: 'annonces', component: AnnoncesComponent },
  { path: 'detailsannonces/:id', component: DetailsannoncesComponent },
  { path: 'ajouterannonces', component: AjouterAnnoncesComponent },
  { path: 'profile', component: ProfileComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
