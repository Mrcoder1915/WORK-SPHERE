import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastController } from '@ionic/angular';
import { IonContent, IonList, IonItem, IonInput, IonLabel, IonSpinner, IonSelect, IonSelectOption, IonGrid, IonRow, IonCol, IonButton } from '@ionic/angular/standalone';
import { ActionHeaderComponent } from '../components/action-header/action-header.component';
import { ApiService } from '../services/api-service';
import { Router } from '@angular/router';
import { ToastService } from '../services/toast';
@Component({
  selector: 'app-add-project',
  templateUrl: './add-project.page.html',
  styleUrls: ['./add-project.page.scss'],
  standalone: true,
  imports: [ActionHeaderComponent, IonContent, IonContent, IonSpinner, IonList, IonItem, IonInput, IonLabel, IonSelect, IonSelectOption, IonGrid, IonRow, IonCol, IonButton, CommonModule, FormsModule]
})
export class AddProjectPage implements OnInit {
  departmentList: any[] = []
  isLoading: boolean = false
  project = {
    department_id: 0,
    project_name: '',
    project_description: '',
    start_date: null,
    end_date: null
  };

  constructor(private api: ApiService, private toast: ToastService, private router: Router) { }

  ngOnInit() {
    this.loadDept()
  }

  onSubmit(){
        if (
          !this.project.department_id ||
          !this.project.project_name ||
          !this.project.project_description ||
          !this.project.start_date ||
          !this.project.end_date
        ) {
          this.toast.show("All fileds are required!",  "danger", 5000, "bottom");
          return
        }
    this.isLoading = true
    this.api.createproject(this.project).subscribe({
      next: () => {
        this.isLoading = false
        this.toast.show("Project created successfully!",  "success", 3000, "bottom");
        this.router.navigate(['/projects']);
      },
      error: (err) =>{ 
        console.log(err)
        this.toast.show("Failed to create project.",  "danger", 3000, "bottom");
         this.isLoading = false
      }
    })
    
  }

  loadDept(){
    this.api.getDepartment().subscribe({
      next: (res) => {
        this.departmentList = res.data
        console.log("in create Project: ", this.departmentList);      
      }
    })
  }

}
