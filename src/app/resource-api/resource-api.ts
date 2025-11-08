import { Component, OnInit } from '@angular/core';
import { ResourceService } from '../Services/resource';
import { rxResource } from '@angular/core/rxjs-interop';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-resource-api',
  imports: [JsonPipe],
  templateUrl: './resource-api.html',
  styleUrl: './resource-api.scss'
})
export class ResourceApi implements OnInit {
  constructor(private resourceService : ResourceService){}

  ngOnInit(): void {
    this.getData()
  } 

  data: any;

  getData(){
    // this.resourceService.getAllData().subscribe(res=>{
    //   this.data = res
    // })
    this.data = this.resourceService.rxResourceData;
    this.data = this.resourceService.resourceData;
  }


  
}
