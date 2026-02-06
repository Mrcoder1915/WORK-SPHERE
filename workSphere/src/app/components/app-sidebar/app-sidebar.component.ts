import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Auth } from 'src/app/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './app-sidebar.component.html',
  styleUrls: ['./app-sidebar.component.scss'],
  imports: [CommonModule, RouterModule]
})
export class AppSidebarComponent  implements OnInit {

  constructor(private auth: Auth) { }

    Logout(){
    this.auth.logout()
    console.log("logout");
  }

  ngOnInit() {}
    isOpen = false;

  toggle() {
    this.isOpen = !this.isOpen;
  }

  open() {
    this.isOpen = true;
  }

  close() {
    this.isOpen = false;
  }
}
