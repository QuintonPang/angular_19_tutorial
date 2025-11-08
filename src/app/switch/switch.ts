import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-switch',
  imports: [CommonModule],
  templateUrl: './switch.html',
  styleUrl: './switch.scss'
})
export class Switch {

  grade:number = 0;
  set(x:number){
    this.grade = x;
  }
}
