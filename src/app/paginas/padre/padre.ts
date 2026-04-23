import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-padre',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './padre.html',
  styleUrl: './padre.css',
})
export class Padre {
  hijoVisible = false;

  onActivateChild() {
    this.hijoVisible = true;
  }

  onDeactivateChild() {
    this.hijoVisible = false;
  }
}
