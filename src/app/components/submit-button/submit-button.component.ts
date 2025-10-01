import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, NgForm } from '@angular/forms';
@Component({
  selector: 'app-submit-button',
  templateUrl: './submit-button.component.html',
  styleUrls: ['./submit-button.component.css']
})
export class SubmitButtonComponent implements OnInit {
   @Input() form!: FormGroup | NgForm;
  constructor() { }

  ngOnInit(): void {
  }
  onSubmit(){
    if(this.form.valid){
      console.log(this.form.value);
    }else{
      console.error('Form is invalid. Please check all required fields.');
    }
  
  }
}
