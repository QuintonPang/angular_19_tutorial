import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.scss'
})
export class DataBinding {
  name:string = "FEDLearning";
  topic: string  = "Data Binding in Angular 19";
  random: string = ""
  onSave(){
    alert( "Data Binding using Angular 19 is Awesome!");
  }
}
