import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./users/navbar/navbar.component";
import { EmployeeService } from './services/employee.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent,TranslateModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
 title(title: any) {
   throw new Error('Method not implemented.');
 }
 constructor(private employeeService: EmployeeService) {
  this.employeeService.getEmployees();
}}
