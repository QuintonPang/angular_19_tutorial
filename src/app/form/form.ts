import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../user';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-form',
  imports: [FormsModule, JsonPipe],
  templateUrl: './form.html',
  styleUrl: './form.scss'
})
export class Form implements OnInit {
  ngOnInit(): void {
    this.userObject = {
      email:"quinton@gmail.com",
      password:"123",
    }
  }
  email:string = '';
  userObject: User={};
  onSubmit(userForm:NgForm){
    console.log(userForm.value);
  }


  setValues(userForm: NgForm){
    userForm.setValue(
      {
        email:'new@gmail.com',
        password:'',
      }
    )
  }
  patchValues(userForm: NgForm){
    userForm.control.patchValue(
      {
        email:'new2@gmail.com',
      }
    )
  }
  resetValues(userForm: NgForm){
    userForm.reset();
    // userForm.resetForm();
  }
}
