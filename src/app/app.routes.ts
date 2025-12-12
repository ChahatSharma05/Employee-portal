import { Routes } from '@angular/router';
import { EmployeeListComponent } from './users/employee-list/employee-list.component';
import { MedicalDetailsComponent } from './users/medical-details/medical-details.component';
import { EmployeeChartsComponent } from './users/employee-charts/employee-charts.component';
import { SettingsComponent } from './settings/settings.component';
import { EditEmployeeComponent } from './users/edit-employee/edit-employee.component';
import { EditMedicalComponent } from './users/edit-medical/edit-medical.component';

export const routes: Routes = [
    {path:'', redirectTo:'employees',pathMatch:'full'},
    {path:'employees', component:EmployeeListComponent},
    {path:'employees/edit/:id', component:EditEmployeeComponent},
    {path:'employees/add',component:EditEmployeeComponent},
    {path:'medical-details',component:MedicalDetailsComponent},
    {path:'medicalEmployees/edit/:mid',component:EditMedicalComponent},
     {path:'medicalEmployees/edit',component:EditMedicalComponent},
    {path:'charts', component:EmployeeChartsComponent},
    {path:'settings',component:SettingsComponent},
    {path:'**', redirectTo:'employees'}
];
