import { AfterContentChecked, AfterContentInit, AfterViewInit, Component, DoCheck, OnChanges, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SharedData } from '../shared-data';

@Component({
  selector: 'app-user',
  imports: [RouterLink],
  templateUrl: './user.html',
  styleUrl: './user.scss'
})
export default class User implements OnChanges, OnInit, DoCheck, AfterContentInit, AfterContentChecked, AfterViewInit, AfterViewInit, OnDestroy{
  dummyData:any; 
  
  
  constructor(private router: Router, private _sharedData: SharedData){
    this.dummyData = _sharedData?.userData
    console.log("constructor called")
  }
  ngOnDestroy(): void {
    console.log("ON DESTROYED CALLED")
  }
  ngAfterViewInit(): void {
    console.log("After view called")
  }
  ngAfterContentChecked(): void {
    console.log("After content checked called")
  }
  ngAfterContentInit(): void {
    console.log("After content init called")
  }
  ngDoCheck(): void {
    console.log("Do check called")
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log("on chagnes called")
  }

  ngOnInit(): void{
    console.log("ng on init")
  }

  login (){
    // this.router.navigateByUrl("/directives")
    this.router.navigate(["/directives"])
  }
}
