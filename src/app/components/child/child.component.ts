import { Component, OnInit,Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent implements OnInit {
  
  @Input() item:string='';
  @Input() sports:string[]= [];
   @Output() newItemEvent=new EventEmitter<string>();
  @Output() alertEvent=new EventEmitter<string>();
  counter:number=0;
   addNewItem(value:string){
    this.newItemEvent.emit(value);
   }
   alert(name:string){
    this.alertEvent.emit(name);
   }

   
  constructor() { }

  ngOnInit(): void {
    this.counter=0;
   }
   increment(){
    this.counter++;
   }
}
