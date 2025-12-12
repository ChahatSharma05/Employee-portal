import { Component, inject, OnInit } from '@angular/core';
import { MedicalUsersService } from '../../services/medical-users.service';
import { medicalUsers } from '../../interfaces/medical';
import { RouterLink } from '@angular/router';
import { MultiLangService } from '../../multi-lang.service';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-medical-details',
  imports: [RouterLink,TranslateModule],
  templateUrl: './medical-details.component.html',
  styleUrl: './medical-details.component.css'
})
export class MedicalDetailsComponent implements OnInit {
 private  medicalUsersService = inject( MedicalUsersService)
multiLangService = inject(MultiLangService)

 

 medicoEmployee :medicalUsers[] = []

totalnoDependents = 0

ngOnInit(): void {
  this.medicalUsersService.getUsers().subscribe((data : medicalUsers[]) =>{
    this.medicoEmployee = data.map(user =>{
      const policyMaxAmount = user.salary <= 500000 ? 1000000 :  user.salary*2.5
      const balanceLeft = policyMaxAmount - user.claimedAmount
      return {
        ...user,policyMaxAmount,balanceLeft
      }
    })  
     let total = 0
  for(let user of this.medicoEmployee){
    total += user.numberOfDependents
  }
  this.totalnoDependents = total
  })

  // this.totalnoDependents = this.medicoEmployee.reduce((sum,num) => sum+num.numberOfDependents)
}
//updateUser
selectUser(id:number){
// this.medicalUsersService.getSelectedUser(id).subscribe(data =>{
//   console.log(data)
// })
console.log(id)
}
}
