import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
    canActivate: [authGuard]
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'task',
    loadComponent: () => import('./task/task.page').then( m => m.TaskPage),
    canActivate: [authGuard]
  },
  {
    path: 'employee',
    loadComponent: () => import('./employee/employee.page').then( m => m.EmployeePage),
    canActivate: [authGuard]
  },
  {
    path: 'reports',
    loadComponent: () => import('./reports/reports.page').then( m => m.ReportsPage),
    canActivate: [authGuard]
  },
  {
    path: 'login',
    loadComponent: () => import('./login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'add-task',
    loadComponent: () => import('./add-task/add-task.page').then( m => m.AddTaskPage)
  },
  {
    path: 'add-employee',
    loadComponent: () => import('./add-employee/add-employee.page').then( m => m.AddEmployeePage)
  },
  {
    path: 'generate-report',
    loadComponent: () => import('./generate-report/generate-report.page').then( m => m.GenerateReportPage)
  },
  {
    path: 'projects',
    loadComponent: () => import('./projects/projects.page').then( m => m.ProjectsPage)
  },
  {
    path: 'add-project',
    loadComponent: () => import('./add-project/add-project.page').then( m => m.AddProjectPage)
  },
];
