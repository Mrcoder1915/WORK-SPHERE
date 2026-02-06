import { Component, Input, CUSTOM_ELEMENTS_SCHEMA, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonButton, IonButtons} from '@ionic/angular/standalone';
import "iconify-icon"
import { Auth } from 'src/app/services/auth.service';
import { AppSidebarComponent } from '../app-sidebar/app-sidebar.component';

@Component({
  selector: 'app-header',
  templateUrl: './app-header.component.html',
  standalone: true,
  styleUrls: ['./app-header.component.scss'],
  imports: [ AppSidebarComponent, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, CommonModule],
  schemas:[CUSTOM_ELEMENTS_SCHEMA]
})
export class AppHeaderComponent {
  @Input() title: string = "";
  @Input() MenuButton: boolean = false;
  @Input() showSearch: boolean = false

  @ViewChild(AppSidebarComponent) sidebar?: AppSidebarComponent;

  constructor(private auth: Auth){}

  toggleSidebar() {
    
    this.sidebar?.toggle();
  }
}
