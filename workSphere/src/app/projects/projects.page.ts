import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import {
  IonContent,
  IonSelect,
  IonSelectOption,
} from '@ionic/angular/standalone'
import { AppHeaderComponent } from '../components/app-header/app-header.component'
import { AppFooterComponent } from '../components/app-footer/app-footer.component'
import { ActionButtonComponent } from '../components/action-button/action-button.component'
import { ApiService } from '../services/api-service'
import { ToastService } from '../services/toast'
import { Auth } from '../services/auth.service'
import 'iconify-icon'
import { Observable } from 'rxjs'

@Component({
  selector: 'app-projects',
  templateUrl: './projects.page.html',
  styleUrls: ['./projects.page.scss'],
  standalone: true,
  imports: [
    ActionButtonComponent,
    IonContent,
    CommonModule,
    FormsModule,
    AppHeaderComponent,
    AppFooterComponent,
    IonSelectOption,
    IonSelect
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProjectsPage {
  projects: any[] = []
  department: string = 'all'
  departmentList: any[] = []
  user$: Observable<any> = this.auth.user$
  constructor (private api: ApiService, private toast: ToastService,private auth: Auth) {}

  ionViewWillEnter () {
    this.loadProjects()
  }

  onDepartmentChange () {
    this.loadProjects()
  }

  updateProjectStatus (project_id: any, newStatus: string) {
    this.api
      .updateProject({ project_id, status: newStatus })
      .subscribe({
        next: () => {
          this.toast.show('Project status updated successfully', 'success', 2000, 'bottom')
          this.loadProjects()
        }
      })
  }

  loadProjects () {
    this.api.getProject({ department_name: this.department }).subscribe({
      next: res => {
        this.projects = res.projects
        console.log('project: ', this.projects)
      }
    })
    this.api.getDepartment().subscribe({
      next: res => {
        this.departmentList = res.data
        console.log(this.departmentList)
      }
    })
  }
}
