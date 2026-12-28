import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  IsloggedIn: boolean
  userImage: string = 'assets/img/user-placeholder.png'; // Default image
  userName: string = '';

  constructor(private service: CrudService, private router: Router) { }

  ngOnInit(): void {
    this.IsloggedIn = this.service.isLoggedIn();
    if (this.IsloggedIn) {
      const user = this.service.userDetails();
      if (user && user.id) {
        this.userName = user.nom; // Or prenom
        this.service.getAdherantById(user.id).subscribe(
          (data) => {
            if (data.image) {
              this.userImage = data.image;
            }
          },
          (error) => {
            console.error('Error fetching user details:', error);
          }
        );
      }
    }

  }
  logout() {
    console.log("logout")

    localStorage.clear()

    this.router.navigate(['/']).then(() => {
      window.location.reload()
    })
  }
  connexion() {
    this.router.navigate(['/login']).then(() => {
      window.location.reload()
    })
  }



}
