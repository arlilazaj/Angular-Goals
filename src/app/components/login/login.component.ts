import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  @ViewChild('loginForm') loginForm!: NgForm;
  
  user = {
    email: '',
    password: ''
  };
  
  constructor() { }

  ngOnInit(): void {
  }
onSubmit(){
  if (this.loginForm.valid) {
    console.log('Login form submitted:', this.user)
  } else {
    console.log('Form is invalid');
    Object.keys(this.loginForm.controls).forEach(key => {
      this.loginForm.controls[key].markAsTouched();
    });
  }
}
}
