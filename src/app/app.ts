import { Component } from '@angular/core';
import { LoginComponent } from './login/login';
import { RegistrationComponent } from './registration/registration';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [LoginComponent, RegistrationComponent],
  templateUrl: './app.html'
})
export class AppComponent {
}