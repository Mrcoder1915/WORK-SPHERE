import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonButtons, IonBackButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-action-header',
  templateUrl: './action-header.component.html',
  styleUrls: ['./action-header.component.scss'],
  imports: [IonHeader, IonToolbar, IonButtons, IonBackButton, CommonModule],
  standalone: true
})
export class ActionHeaderComponent  implements OnInit {
  @Input() actionTitle: string = ""
  constructor() { }

  ngOnInit() {}

}
