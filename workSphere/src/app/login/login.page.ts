import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonButton, IonInput, IonItem, IonList } from '@ionic/angular/standalone';
import { Auth } from '../services/auth.service';
import { Router } from '@angular/router';
import { ToastService } from '../services/toast';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, IonButton, IonInput, IonItem, IonList]
})
export class LoginPage  {
  email = '';
  password = '';

  constructor(private auth: Auth, private router: Router, private toast: ToastService) {}

  login() {
    if (!this.email || !this.password) {
      this.toast.show("Please Enter email and password", "danger", 2000, "top")
      return;
    }

    this.auth.login(this.email, this.password).subscribe({
      next: () => {   
        this.router.navigate(['/home'])   
      },
      error: () => this.toast.show("Login Fail", "danger", 2000, "top"),
      complete:() => {
        this.auth.loadUserOnce();
      }
    }
  );
  }
}
