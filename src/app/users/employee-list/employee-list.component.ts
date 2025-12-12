import { Component, inject, OnInit } from '@angular/core';
import { Employee, EmployeeService } from '../../services/employee.service';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MultiLangService } from '../../multi-lang.service';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  imports: [FormsModule,RouterLink,TranslateModule,CommonModule],
  templateUrl: './employee-list.component.html',
  styleUrl: './employee-list.component.css'
})
export class EmployeeListComponent implements OnInit {
employees : Employee[] = []

private employeeService = inject(EmployeeService)
isLoading = true;
errorMessage = ''

nameSearch=""
emailSearch=""
companySearch=""
filteredEmployees : Employee[]=[]

sortColumn : string = ''

sortEmployees(column:string){
  this.filteredEmployees = [...this.filteredEmployees].sort((a,b)=>{
    let valA = a[column as keyof Employee]
    let valB = b[column as keyof Employee]

    if(typeof valA === 'string'){
      valA = valA.toLowerCase()
    } if(typeof valB === 'string'){
      valB = valB.toLowerCase()
    }

    if(valA<valB){return -1}
    if(valB<valA){return 1}
    else{return 0}
  })
}

ngOnInit(): void {
  this.employeeService.employees$.subscribe({
    next : data =>{
      this.employees = data
      this.filteredEmployees=data
        console.log('Employees loaded:', this.filteredEmployees);
      this.isLoading = false
      this.onSearchChanges()
    },
    error : (error) =>{
      this.errorMessage = error.message;
      this.isLoading = false;
    }
  })
 // this.employeeService.getEmployees();
}

onSearchChanges(){
  this.filteredEmployees = this.employees.filter(empl => 
    empl.name.toLowerCase().includes(this.nameSearch.toLowerCase())&&
    empl.email.toLowerCase().includes(this.emailSearch.toLowerCase())&&
    empl.companyName.toLowerCase().includes(this.companySearch.toLowerCase())
  )
}

deleteEmployees(id:number){
const check = confirm("Are you sure to delete this employee?")
if(check){
 this.employees=this.employees.filter(emp => emp.id !== id) 
 this.filteredEmployees = this.filteredEmployees.filter(emp => emp.id !== id)

 this.employeeService.deleteEmploye(this.employees)
}
}


multiLangService = inject(MultiLangService)
}
