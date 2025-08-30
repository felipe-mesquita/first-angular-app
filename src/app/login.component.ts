import { Component } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; // Adicione esta linha

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [
    BrowserModule,
    FormsModule // E esta linha
  ],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})

export class LoginComponent {
  username: string = '';
  password: string = '';

  onSubmit() {
    // Logic for handling login will go here
    console.log('Username:', this.username);
    console.log('Password:', this.password);
  }
}