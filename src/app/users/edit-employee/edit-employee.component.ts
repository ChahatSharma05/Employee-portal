import { Component,inject,Input,input, OnInit } from '@angular/core';
import { Employee, EmployeeService } from '../../services/employee.service';
import { FormsModule } from '@angular/forms';
import { Router} from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { MultiLangService } from '../../multi-lang.service';
import { CommonModule } from '@angular/common';
// {RouteInput} from '@angular/router'
@Component({
  selector: 'app-edit-employee',
  imports: [FormsModule,TranslateModule,CommonModule],
  templateUrl: './edit-employee.component.html',
  styleUrls: ['./edit-employee.component.css']
})
export class EditEmployeeComponent implements OnInit {
//@Input({required:true})id!:number;
private employeeService = inject(EmployeeService)

multiLangService = inject(MultiLangService)

 private _id!: number;

  @Input()
  set id(value: string | number) {
    console.log('SET ID CALLED:', value);
    this._id = typeof value === 'string' ? +value : value;
  }

  get id(): number {
    return this._id;
  }
//@Input() id!: number;




employee : Employee|null = null

name = '';
  email = '';
  contactNumber = '';
  companyName = '';
constructor( private router : Router){}

ngOnInit(): void {
  if(!this.id){return}
  this.employeeService.employees$.subscribe({
    next:employee =>{
      const found = employee.find(u => u.id === this.id)
      if(found){
        this.employee = found;
        this.name = found.name;
        this.email = found.email;
        this.contactNumber = found.contactNumber;
        this.companyName = found.companyName;
      }
    }
  })
}saveChanges(){
  console.log('saveChanges called');
  if(this.employee && this.id){
    this.employee.name = this.name;
this.employee.email = this.email;
this.employee.contactNumber = this.contactNumber;
this.employee.companyName = this.companyName;


this.employeeService.updateEmployee(this.id,this.employee).subscribe({
  next:(res)=>{
this.router.navigate(['/employees'])
console.log('update res',res)
alert("Changes are saved!!")
  },
  error:(error)=>{
    alert("Sorry we are not able to fetch the data....")
    this.router.navigate(['/employees'])
  }
})

  }else{
    const newEmployee = {
      id : Math.floor(Math.random()*10000 +10),
      name: this.name,
      email:this.email,
      contactNumber:this.contactNumber,
      companyName : this.companyName
    }
    this.employeeService.addEmployee(newEmployee);
    alert("New employee is added!!")
    this.router.navigate(['/employees'])
  }

  

}
back(){
  this.router.navigate(['/employees'])


}
}

