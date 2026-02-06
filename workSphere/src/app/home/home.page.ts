import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { CommonModule } from '@angular/common'
import {
  IonContent,
  IonList,
  IonItem,
  IonLabel
} from '@ionic/angular/standalone'
import { AppHeaderComponent } from '../components/app-header/app-header.component'
import { AppFooterComponent } from '../components/app-footer/app-footer.component'
import { ActionButtonComponent } from '../components/action-button/action-button.component'
import { ApiService } from '../services/api-service'
import 'iconify-icon'
import { Auth } from '../services/auth.service'
import { Router } from '@angular/router'
import { Observable } from 'rxjs'

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    AppHeaderComponent,
    AppFooterComponent,
    IonList,
    IonItem,
    IonLabel,
    ActionButtonComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HomePage implements OnInit {
  user$: Observable<any> = this.auth.user$
  constructor (
    private api: ApiService,
    private auth: Auth,
    private router: Router
  ) {}

  data: any[] = []
  recentLog: any[] = []
  isLoading: boolean = true

  ngOnInit () {
    this.auth.initializeAuth().subscribe(() => {
      if (!this.auth.isLoggedIn()) {
        this.router.navigate(['/login'])
        return
      }

      this.loadUsers()
    })
  }

  loadUsers () {
    this.isLoading = true // start loading

    let countDone = 0 // track both API calls

    // GET dashboard numbers
    this.api.getNumberOfData().subscribe({
      next: res => (this.data = res),
      error: err => console.error(err),
      complete: () => {
        countDone++
        if (countDone === 2) this.isLoading = false // both finished
      }
    })

    // GET recent logs
    this.api.getRecentLog().subscribe({
      next: res => (this.recentLog = res),
      error: err => console.error(err),
      complete: () => {
        countDone++
        if (countDone === 2) this.isLoading = false
      }
    })
  }
}
