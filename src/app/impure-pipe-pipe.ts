import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'impurePipePipe',
  pure: false,
})
export class ImpurePipePipe implements PipeTransform {

  transform(value: any, ...args: any[]): any {
    return new Date().toLocaleTimeString();
  }

}
