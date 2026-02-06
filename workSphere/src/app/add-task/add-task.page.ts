import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonList, IonItem, IonInput, IonLabel, IonSelect, IonSelectOption, IonGrid, IonRow, IonCol, IonButton } from '@ionic/angular/standalone';
import { ActionHeaderComponent } from '../components/action-header/action-header.component';
import { ApiService } from '../services/api-service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.page.html',
  styleUrls: ['./add-task.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule, ActionHeaderComponent, IonList, IonItem, IonInput, IonLabel, IonSelect, IonSelectOption, IonGrid, IonRow, IonCol, IonButton]
})
export class AddTaskPage implements OnInit {
  employees: any[] = []
  projects: any[] = []
  isLoading: boolean = false
  tasks = {
    assigned_to: 0,
    project_id: 0,
    task_title: "",
    task_description: "",
    priority: "low",
    due_date: null
  }
  constructor(private api: ApiService, private toastCtrl: ToastController) { }

  
  async presentToast(message: string, duration: number, color: string) {
  const toast = await this.toastCtrl.create({
    message,
    duration,
    position: 'bottom',
    color,
    cssClass: 'toast-white-text',
     animated: true,
     mode: "ios"
  });
  
  toast.present();
}

  onSubmit(){
        if (
          !this.tasks.assigned_to ||
          !this.tasks.project_id ||
          !this.tasks.task_title ||
          !this.tasks.task_description ||
          !this.tasks.priority ||
          !this.tasks.due_date
        ) {
          this.presentToast("All fileds are required!", 5000, "danger");
          console.log(this.tasks);
          
          return
        }
    this.api.createTask(this.tasks).subscribe({
       next: () => {
        this.isLoading = false
        this.presentToast("Project created successfully!", 3000, "success");
      },
      error: (err) =>{ 
        console.log(err)
        this.presentToast("Failed to create project.", 3000, "danger");
         this.isLoading = false
      }
    })
  }

  ngOnInit() {
    this.loadEmployee()
  }

  loadEmployee(){
    this.api.getEmployee({department_name: "all"}).subscribe({
      next: (res) => {
        this.employees = res.data
        console.log(this.employees);
        
      },
      error: (err) => {
        console.log(err);     
      }
    })
    this.api.getProject({department_name: "all"}).subscribe({
      next: (res) => {
        this.projects = res.projects
        console.log(this.projects);
        
      },
      error: (err) => {
        console.log(err);     
      }
    })
  }


}
