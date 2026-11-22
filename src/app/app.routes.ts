import { Routes } from '@angular/router';
import { LoginPageComponent } from '@app/pages/dashboard/login/login-page/login-page.component';
import { HomeComponent } from '@app/pages/home/home.component';
import { DashboardMainComponent } from '@app/pages/dashboard/dashboard-main/dashboard-main.component';
import { authGuard } from '@app/services/auth.guard';
import { EditProjectComponent } from '@app/pages/dashboard/edit-project/edit-project.component';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: '', component: HomeComponent },
  { path: 'admin/login', component: LoginPageComponent },
  {
    path: 'admin/dashboard',
    component: DashboardMainComponent,
    canActivate: [authGuard],
  },
  {
    path: 'admin/edit-project',
    component: EditProjectComponent,
    canActivate: [authGuard],
  },
];