import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { medicalUsers } from '../interfaces/medical';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MedicalUsersService {
 url = "http://localhost:3000/employees"

private http = inject(HttpClient)
  constructor() { }
  getUsers():Observable<medicalUsers[]>{
    const url = "http://localhost:3000/employees"
return this.http.get<medicalUsers[]>(url)
  }

  saveUsers(user:medicalUsers):Observable<medicalUsers>{
    const url = "http://localhost:3000/employees"
return this.http.post<medicalUsers>(url,user)
  }


getSelectedUser(id:number):Observable<medicalUsers>{
return this.http.get<medicalUsers>(this.url+'/'+id)
}

updateUser(user:medicalUsers):Observable<medicalUsers>{
return this.http.put<medicalUsers>(this.url+"/"+user.id,user)
}
}