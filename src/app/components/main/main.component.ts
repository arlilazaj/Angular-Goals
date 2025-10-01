import { Component, OnInit, ViewChild } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.css']
})
export class MainComponent implements OnInit {
  name="";
  @ViewChild(ChildComponent,{static:true}) child?: ChildComponent;
  title = 'angular-goals';
  currentItem='sport'
  sports=['cricket','football','hockey','tennis','basketball']
  items= ['item1','item2','item3','item4'];
  addNewItem(item:string){
    this.items.push(item);
  }
  alert(name:string){
    alert("Hello " +  name);
  }
  increment(){
    this.child?.increment();
  }

  amount=123.3;
  amount2=123.3456789;
  company="Google";
  reverseName="facebook";
  purchasedOn='2012-01-01';
  date="2025-01-01";
  users=[
    {
      id:1,
      name:'Arli',
      age:23,
      city:''
    },
    {
      id:2,
      name:'devis',
      age:23,
      city:''
    }
  ]
  
  isSport=true;

  constructor(private router:Router) { }

  ngOnInit(): void {
  }
  navigateToRegister(){
    this.router.navigate(['/register']);
  }
}
