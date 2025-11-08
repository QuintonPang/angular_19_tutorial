import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.scss'
})
export class ReactiveForm {
  reactiveForm: FormGroup;

  // constructor() {
  //   this.reactiveForm = new FormGroup({
  //     firstName: new FormControl(""),
  //     lastName: new FormControl(""),
  //     email: new FormControl(""),
  //     password: new FormControl(),
  //     isChecked: new FormControl(),
  //     address: new FormGroup({
  //       street: new FormControl(""),
  //       postcode: new FormControl(""),
  //     }),
  //   })
  // }

  constructor(private fb: FormBuilder) {
    this.reactiveForm = this.fb.group({
      firstName: ['',[Validators.required,Validators.pattern("^[a-zA-Z]+$")]],
      lastName: ['',[Validators.required, Validators.minLength(10)]],
      email: ['',[Validators.required, Validators.maxLength(15),Validators.email]],
      password: [''],
      isChecked: [''],
      address: this.fb.group({
        street: [''],
        postcode: [''],
      }),
      skills: this.fb.array([])
    })
  }

  get skills(): FormArray {
    return this.reactiveForm.get('skills') as FormArray
  }

  newSkill(): FormGroup {
    return this.fb.group({
      skill: ''
    })
  }

  onSubmit() {
    console.log(this.reactiveForm.value)
  }

  addSkill(){
    this.skills.push(this.newSkill())
  }

  deleteSkill(i: number){
    this.skills.removeAt(i)
  }

  setValues() {
    this.reactiveForm.setValue(
      {
        firstName: 'quinton',
        lastName: ("qq"),
        email: ("test@gamil.com"),
        password: ("123"),
        isChecked: (true),
        address: ({
          street: ("123"),
          postcode: ("123"),
        }),
      })
  }
  patchValues() {
    this.reactiveForm.patchValue(
      {
        firstName: 'quinton',

      })
  }

  resetForm() {
    this.reactiveForm.reset()
  }
  resetOneField() {
    this.reactiveForm.controls['firstName'].reset()
  }
}
