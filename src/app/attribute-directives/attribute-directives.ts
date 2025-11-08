import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-attribute-directives',
  imports: [CommonModule],
  templateUrl: './attribute-directives.html',
  styleUrl: './attribute-directives.scss'
})
export class AttributeDirectives {
  textColor:string = 'text-primary';

  onToggleColor():void {

    this.textColor = this.textColor === 'text-primary' ? 'text-danger' : 'text-primary';
  }

  customClass:any = { color: 'yellow', 'background-color': 'blue' };
}
