import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SharedData {

  API_URL: string = "https://jsonplaceholder.typicode.com/users";

  constructor( private _http: HttpClient){

  }

  getUserData(){
    return this._http.get(this.API_URL);
  }
  userData = {
    id: 1,
    username: 'Quinton',
    email: 'quinton@gmail.com',
    subscription: 'no'
  }

  isEligible() {
    return (this.userData?.subscription == 'basic' && this.userData?.email.endsWith("@gmail.com"))


  }
}
