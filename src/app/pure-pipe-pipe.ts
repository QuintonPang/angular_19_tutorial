import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'purePipe',
  pure: false,
})
export class PurePipePipe implements PipeTransform {

  transform(value: any, ...args: any[]): any {
    return new Date().toLocaleTimeString();
  }

}
