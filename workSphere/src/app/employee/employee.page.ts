import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonSelect, IonSelectOption, IonList, IonItem, IonLabel} from '@ionic/angular/standalone';
import { AppFooterComponent } from '../components/app-footer/app-footer.component';
import { AppHeaderComponent } from '../components/app-header/app-header.component';
import { ActionButtonComponent } from '../components/action-button/action-button.component';
import "iconify-icon"
import { ApiService } from '../services/api-service';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.page.html',
  styleUrls: ['./employee.page.scss'],
  standalone: true,
  imports: [ActionButtonComponent, IonContent, CommonModule, FormsModule, AppHeaderComponent, AppFooterComponent, IonSelectOption, IonSelect, IonList, IonItem, IonLabel],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class EmployeePage implements OnInit {

  employees: any[] = []
  department: string = "all"
  departmentList: any[] = []

  constructor(private api: ApiService) { }

  ngOnInit() {
    this.loadEmployee()
  }

  onDepartmentChange(){
    this.loadEmployee()
  }

  loadEmployee(){
    this.api.getEmployee({department_name: this.department}).subscribe({
      next: (res) => {
        this.employees = res.data
        console.log(this.employees);
        
      },
      error: (err) => {
        console.log(err);     
      }
    })
    this.api.getDepartment().subscribe({
      next: (res) => {
          this.departmentList = res.data;
          console.log(res.data);
          
      },
      error: (err) => console.log(err)
    })
  }

}
