import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent} from '@ionic/angular/standalone';
import { AppHeaderComponent } from '../components/app-header/app-header.component';
import { AppFooterComponent } from '../components/app-footer/app-footer.component';
import { ActionButtonComponent } from '../components/action-button/action-button.component';
import "iconify-icon"
import { ApiService } from '../services/api-service';

interface TaskSummary {
  total_tasks: number;
  pending_tasks: number;
  completed_tasks: number;
  overdue_tasks: number;
}
interface ReportSummary {
  overdue: Number,
  productivity_score : Number,
  total_present: Number, 
  total_today_task: Number
}
@Component({
  selector: 'app-reports',
  templateUrl: './reports.page.html',
  styleUrls: ['./reports.page.scss'],
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [ActionButtonComponent, IonContent, CommonModule, FormsModule, AppFooterComponent, AppHeaderComponent]
})


export class ReportsPage implements OnInit {

  reportSummary: ReportSummary = {
    overdue: 0,
    productivity_score : 0,
    total_present: 0, 
    total_today_task: 0
  }
  taskSummary: TaskSummary = {
    total_tasks: 0,
    pending_tasks: 0,
    completed_tasks: 0,
    overdue_tasks: 0
  };
  constructor(private api: ApiService) { }

  ngOnInit() {
    this.loadSummary()
  }

  loadSummary(){
    this.api.getReportSummary().subscribe({
      next: (res) => {
        this.reportSummary = res
        console.log(this.reportSummary);
        
      },
      error: (err) => console.log(err)
    })

    this.api.getTaskSummary().subscribe({
      next: (res) => {
        this.taskSummary = res
        console.log(this.taskSummary);
        
      },
      error: (err) => console.log(err)
    })
  }

}
