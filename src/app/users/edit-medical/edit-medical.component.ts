import { Component, inject, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { medicalUsers } from '../../interfaces/medical';
import { MedicalUsersService } from '../../services/medical-users.service';
import { MultiLangService } from '../../multi-lang.service';
import { TranslateModule } from '@ngx-translate/core';


@Component({
  selector: 'app-edit-medical',
  imports: [FormsModule,TranslateModule],
  templateUrl: './edit-medical.component.html',
  styleUrl: './edit-medical.component.css'
})
export class EditMedicalComponent implements OnInit {

@Input()mid!:number

medicalEmployee :medicalUsers|null = null
private medicalUsersService = inject(MedicalUsersService)

constructor(private route : Router){}
selectedUser:medicalUsers|null = null


  addUser(user:medicalUsers){
    if(!this.selectedUser){
      const policyMaxAmount = user.salary <= 500000 ? 1000000 : user.salary*2.5
   const balanceLeft = policyMaxAmount - user.claimedAmount
   const newUser={...user,policyMaxAmount,balanceLeft}
    this.medicalUsersService.saveUsers(newUser).subscribe(data=>console.log(data))
    alert("New medical details are added!!")
    this.route.navigate(['/medical-details'])
    }else{
      const newUser = {...user,id:this.selectedUser.id}
      this.medicalUsersService.updateUser(newUser).subscribe((data)=>{
        this.route.navigate(['/medical-details'])
      })
    }
   
  }

goback(){
  this.route.navigate(['/medical-details'])

}



ngOnInit(): void {
  this.medicalUsersService.getSelectedUser(this.mid).subscribe(data =>{
    this.selectedUser = data
  })
}
multiLangService = inject(MultiLangService)

}
