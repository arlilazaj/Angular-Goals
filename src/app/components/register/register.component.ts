import { Component, OnInit } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { UserRegistrationService } from '../../services/user-registration.service';


interface Gender{
  id:number;
  name:string;
} 

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup;

  constructor(private userRegistrationService: UserRegistrationService) {
    this.registerForm = this.userRegistrationService.createRegistrationForm();
  }

  ngOnInit(): void {
 
     this.registerForm.get('gender')?.setValue(2);
     this.registerForm.get('address.city')?.valueChanges.subscribe(value=>{
      if(value.toLowerCase()=='tirana'){
       this.registerForm.get('address.zip')?.patchValue('1000',{emitEvent:false});
      }else{
        this.registerForm.get('address.zip')?.patchValue('',{emitEvent:false});
      }
  
     });
  }

  genders: Gender[] =[
    {id:1,name:'male'},
    {id:2,name:'female'},
    {id:3,name:'other'},
  ]

  get skills(): FormArray {
    return this.registerForm.get('skills') as FormArray;
  }

  addSkill(){
    const skillGroup = this.userRegistrationService.createSkillGroup();
    this.skills.push(skillGroup);
  }

  removeSkill(index: number){
    this.skills.removeAt(index);
  }

  
  


}