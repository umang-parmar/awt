import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  user = {
    username: '',
    password: ''
  };

  submittedData: any = null;

  onSubmit() {
    console.log('FORM SUBMITTED');

    this.submittedData = { ...this.user };

    console.log(this.submittedData);
  }
}