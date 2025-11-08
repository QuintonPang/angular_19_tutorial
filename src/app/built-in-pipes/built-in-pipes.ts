import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { of } from 'rxjs';
import { CustomPipe } from '../custom-pipe';
import { PurePipePipe } from '../pure-pipe-pipe';
import { ImpurePipePipe } from '../impure-pipe-pipe';

@Component({
  selector: 'app-built-in-pipes',
  imports: [CommonModule, CustomPipe, PurePipePipe, ImpurePipePipe],
  templateUrl: './built-in-pipes.html',
  styleUrl: './built-in-pipes.scss'
})
export class BuiltInPipes {
  angularPipes: string = 'test'
  jsonData: any = {
    name:'Quinton',
    age: 21,
  }
  date: Date = new Date();

  decimal: any =  2.11;
 
  items = of(['APple','Banana']);

  mobileNumber:any = "0193903300";
}
