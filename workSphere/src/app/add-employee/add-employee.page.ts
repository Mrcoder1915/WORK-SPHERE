import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonList, IonItem, IonInput, IonLabel, IonSelect, IonSelectOption, IonGrid, IonRow, IonCol, IonButton } from '@ionic/angular/standalone';
import { ActionHeaderComponent } from '../components/action-header/action-header.component';
import { ApiService } from '../services/api-service';
import { ToastController } from '@ionic/angular';
import { Observable } from 'rxjs';
import { Auth } from '../services/auth.service';

@Component({
  selector: 'app-add-employee',
  templateUrl: './add-employee.page.html',
  styleUrls: ['./add-employee.page.scss'],
  standalone: true,
  imports: [ActionHeaderComponent, IonContent, IonContent, IonList, IonItem, IonInput, IonLabel, IonSelect, IonSelectOption, IonGrid, IonRow, IonCol, IonButton, CommonModule, FormsModule]
})
export class AddEmployeePage implements OnInit {

  user$: Observable<any> = this.auth.user$;
  departmentList: any[] = []
  isLoading: boolean = false
  employee = {
    department_id: 0,
    first_name: '',
    last_name: '',
    user_name: '',
    email: '',
    password: '',
    role: ''
  };

  constructor(private api: ApiService, private toastCtrl: ToastController, private auth: Auth) { }

  ngOnInit() {
    this.loadDept()
  }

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
          !this.employee.department_id ||
          !this.employee.first_name ||
          !this.employee.last_name ||
          !this.employee.user_name ||
          !this.employee.email ||
          !this.employee.password ||
          !this.employee.role
        ) {
          this.presentToast("All fileds are required!", 5000, "danger");
          return
        }
    this.isLoading = true
    this.api.createUser(this.employee).subscribe({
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

  loadDept(){
    this.api.getDepartment().subscribe({
      next: (res) => {
        this.departmentList = res.data
        console.log("in create Project: ", this.departmentList);      
      }
    })
  }

}

