import { Routes } from '@angular/router';
import User from './user/user'
import { Directives } from './directives/directives';
import { DataBinding } from './data-binding/data-binding';
import { PageNotFound } from './page-not-found/page-not-found';
import { BuiltInPipes } from './built-in-pipes/built-in-pipes';
import { Form } from './form/form';
import { ReactiveForm } from './reactive-form/reactive-form';
import { Profile } from './profile/profile';
import { Crud } from './crud/crud';
import { AddUser } from './add-user/add-user';
import { UpdateUser } from './update-user/update-user';
import { ResourceApi } from './resource-api/resource-api';
export const routes: Routes = [
    // {path:'', component: User}，
    {path:'', redirectTo: 'user', pathMatch:'full'},
    {path: 'user', component: User},
    {path: 'data-binding', component: Directives},
    {path: 'directives', component: DataBinding},
    {path: 'directives', component: DataBinding},
    {path: 'built-in-pipes', component: BuiltInPipes},
    {path: 'form', component: Form},
    {path: 'reactive', component: ReactiveForm},
    {path: 'profile', component: Profile},
    {path : 'crud', component: Crud},
    {path : 'addUser', component: AddUser},
    {path : 'updateUser/:id', component: UpdateUser},
    {path : 'resourceApi', component: ResourceApi},
    {path : '**', component: PageNotFound},
];
