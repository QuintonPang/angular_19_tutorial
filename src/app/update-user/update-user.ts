import { Component, OnInit } from '@angular/core';
import { CrudService } from '../crud';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-user',
  imports: [ReactiveFormsModule],
  templateUrl: './update-user.html',
  styleUrl: './update-user.scss'
})
export class UpdateUser implements OnInit{
  updateUserForm: FormGroup
  constructor(private crud: CrudService, private activeRoute: ActivatedRoute, private router: Router, private fb: FormBuilder){ 

    this.updateUserForm = this.fb?.group({
      id:[''],
      name:[''],
    })  
  }
 
  userData: any;
  userId: string = ''
  ngOnInit(): void {
    this.userId = this.activeRoute.snapshot.params['id']
    this.crud.getDataById(this.userId).subscribe(res=>{
      this.userData = res
    })

    this.updateUserForm.setValue({id:this.userData.id,name:this.userData.name})
  }

  onSubmit(){
    this.crud.putDataById(this.userId,this.updateUserForm.value).subscribe(res=>{
      this.router.navigateByUrl('crud')
    })
  }
}
