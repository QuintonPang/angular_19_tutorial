import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import User from './user/user';
import { DataBinding } from './data-binding/data-binding';
import { Directives } from './directives/directives';
import { StructuralDirective } from './structural-directive/structural-directive';
import { NgForVsFor } from './ng-for-vs-for/ng-for-vs-for';
import { Switch } from './switch/switch';
import { AttributeDirectives } from './attribute-directives/attribute-directives';

@Component({
  selector: 'app-root',
  imports: [ RouterOutlet , RouterLink, RouterLinkActive] ,
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular_19_tutorial');
}
