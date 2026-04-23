import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Auth } from './servicios/auth';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected readonly title = signal('guards');
  auth = inject(Auth);

  ngOnInit(): void {
    
    const user = localStorage.getItem('user');
    if (user) {
      this.auth.register(JSON.parse(user));
    } 
    console.log(this.auth.user());
  }
}
