import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ng-for-vs-for',
  imports: [CommonModule],
  templateUrl: './ng-for-vs-for.html',
  styleUrl: './ng-for-vs-for.scss'
})
export class NgForVsFor {
  employees: any[] = [
    {empName:'John',empId:101,empDept:'IT'},
    {empName:'Bob',empId:102,empDept:'HR'},
    {empName:'Peter',empId:103,empDept:'HR'},
  ]

  // companies: string[] = 
  //   ["ibm","google","microsoft"]

  companies: string[] = 
    []
  
}
