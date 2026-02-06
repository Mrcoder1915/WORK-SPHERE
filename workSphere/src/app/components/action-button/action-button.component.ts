import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import "iconify-icon"
import { Auth } from 'src/app/services/auth.service';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-action-button',
  standalone: true,
  templateUrl: './action-button.component.html',
  styleUrls: ['./action-button.component.scss'],
  imports: [RouterModule, CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA,
  ]
})
export class ActionButtonComponent implements OnInit {
    user$: Observable<any> = this.auth.user$;

  constructor(private auth: Auth) {}

  ngOnInit() {
        this.user$.subscribe(user => {
    console.log("USER DATA:", user);
  });
      
  }
}
