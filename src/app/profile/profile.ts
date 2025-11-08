import { Component } from '@angular/core';
import { SharedData } from '../shared-data';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.scss'
})
export class Profile {

  isEligible: boolean;
  dummyData: any;
   apiData: any;

 constructor (private _sharedData: SharedData){
  this.dummyData  = _sharedData.userData;
  this.isEligible = _sharedData?.isEligible();
 }  

 ngOnInit(){
  this.getData();
 }

 getData(){
  this._sharedData.getUserData().subscribe(res=>{
    this.apiData = res
  })
 }
}

