import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import {
  IonContent,
  IonSelect,
  IonSelectOption
} from '@ionic/angular/standalone'
import { AppHeaderComponent } from '../components/app-header/app-header.component'
import { AppFooterComponent } from '../components/app-footer/app-footer.component'
import { ActionButtonComponent } from '../components/action-button/action-button.component'
import { ApiService } from '../services/api-service'
import 'iconify-icon'

@Component({
  selector: 'app-task',
  templateUrl: './task.page.html',
  styleUrls: ['./task.page.scss'],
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
export class TaskPage implements OnInit {
  tasks: any[] = []
  department: string = 'all'
  departmentList: any[] = []

  constructor (private api: ApiService) {}

  ngOnInit () {
    this.loadUsers()
  }

  onDepartmentChange () {
    // not needed if you use ngModel, but safe
    this.loadUsers() // 🔥 reload tasks when department changes
  }

  updateTask (status: string, task_id: number) {
    this.api.updateTask({ status, task_id }).subscribe({
      next: () => {
        this.loadUsers()
      },
      error: err => console.error(err)
    })
  }

  loadUsers () {
    this.api.getTask({ department: this.department }).subscribe({
      next: res => {
        this.tasks = res.data
        console.log(this.tasks)
      },
      error: err => console.error(err)
    })
    this.api.getDepartment().subscribe({
      next: res => {
        this.departmentList = res.data
        console.log(this.departmentList)
      }
    })
  }
}
