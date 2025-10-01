import { Pipe } from "@angular/core";

import { PipeTransform } from "@angular/core";

@Pipe({
    name:'reverseName'
  })
  export class ReverseNamePipe implements PipeTransform {
    transform(value:string):string{
      return value.split('').reverse().join('');
    }    
  }
  
  @Pipe({
    name:'lekCurrency'
  })
  export class LekCurrencyPipe implements PipeTransform{
    transform(value:number):string{
      return value.toFixed(3) + 'Lek';
    }
  }
  @Pipe({
    name:'formatDate'
  })
  export class FormatDatePipe implements PipeTransform{
    transform(value:string):string{
      return new Date(value).toLocaleDateString();
    }
  }