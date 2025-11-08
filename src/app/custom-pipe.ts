import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'custom'
})
export class CustomPipe implements PipeTransform {

  private DatePipe= new DatePipe('en-us');
  transform(value: any, ...args: any[]): any {
    // return value ? '+60'+value :'N/A';

    return this.DatePipe.transform(value,'MMM/yyyy');
  }

}
