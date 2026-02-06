import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import {IonFooter, IonToolbar} from "@ionic/angular/standalone"
import { CommonModule } from '@angular/common';
import 'iconify-icon';
import { Observable } from 'rxjs';
import { Auth } from 'src/app/services/auth.service';

@Component({
  selector: 'app-footer',
  templateUrl: './app-footer.component.html',
  standalone: true,
  styleUrls: ['./app-footer.component.scss'],
  imports: [IonFooter, IonToolbar, RouterModule, CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] 

})
export class AppFooterComponent  {
user$: Observable<any> = this.auth.user$;

  constructor(private auth: Auth) {}

  ngOnInit() {
        this.user$.subscribe(user => {
    console.log("USER DATA:", user);
  });
      
  }
}
