import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './registration.html',
  styleUrls: ['./registration.css']
})
export class RegistrationComponent {

  user = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    gender: '',
    username: '',
    password: ''
  };

  submittedData: any = null;

  onSubmit() {
    this.submittedData = { ...this.user };
    console.log(this.submittedData);
  }

}
