import { Component, OnInit } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { Auth } from './services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent implements OnInit {
  constructor(private auth: Auth, private router: Router) {}

  ngOnInit() {
    // restore access token on page refressh
    this.auth.refreshToken().subscribe({
      next: () => {console.log('Access token restored')
         
      },
      error: () => {console.log('User not logged in');
        this.router.navigate(["/login"])
      },
      complete: () => this.auth.loadUserOnce()
      
    });
  }
}

