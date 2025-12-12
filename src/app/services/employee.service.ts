import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, map, Observable, throwError } from 'rxjs';

export interface Employee{
  id : number,
  name: string,
  email : string,
  contactNumber : string,
  companyName : string
}

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor() { }

  private http = inject(HttpClient)

  private apiUrl = 'https://jsonplaceholder.typicode.com/users'

  private employeesSubject = new BehaviorSubject<Employee[]>([])
  employees$ = this.employeesSubject.asObservable()

getEmployees(){
 this.http.get<any[]>(this.apiUrl).pipe(
  map(users => 
    users.map(user=>
     ({id : user.id,
  name: user.name,
  email : user.email,
  contactNumber : user.phone,
  companyName : user.company?.name})
 ) ),
  catchError(error => {
    return throwError(()=> new Error('This is error!!!'))
  })
).subscribe(data =>{
  this.employeesSubject.next(data)
})
}

updateEmployee(id:number,data:Employee):Observable<Employee>{
return this.http.put<Employee>(`${this.apiUrl}/${id}`,data).pipe(
  map(response =>{
    const current = this.employeesSubject.value;
    const updatedList = current.map(emp =>emp.id === id ? data:emp)
    this.employeesSubject.next(updatedList)
    return response
  })
)

}


addEmployee(newEmp:Employee){
  const current = this.employeesSubject.value;
  const updatedList = [...current,newEmp]
  this.employeesSubject.next(updatedList)
}

deleteEmploye(employes:Employee[]){
  this.employeesSubject.next(employes)
}
}
