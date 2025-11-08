import { Component, OnInit } from '@angular/core';
import { Iuser } from '../iuser';
import { CrudService } from '../crud';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-crud',
  imports: [CommonModule],
  templateUrl: './crud.html',
  styleUrl: './crud.scss'
})
export class Crud implements OnInit {

  data: Iuser[] = [];

  constructor(private crud: CrudService, private router: Router) { }
  ngOnInit(): void {
    console.log("RANn")
    this.getAllData()
  }



  getAllData() {

    this.crud.getData().subscribe(res => {
      this.data = res
    })
  }

  addNewUser() {
    this.router.navigateByUrl('/addUser')
  }
  updateUser(id: string) {
    this.router.navigate(['/updateUser', id])
  }

  deleteUser(id: string) {
    this.crud.deleteData(id).subscribe(res => {
      this.getAllData()
    })
  }
}
