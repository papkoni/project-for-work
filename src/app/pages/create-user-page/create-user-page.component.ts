import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-create-user-page',
  standalone: true,
  imports: [
    FormsModule,
    RouterOutlet],
  templateUrl: './create-user-page.component.html',
  styleUrls: ['./create-user-page.component.scss']
})
export class CreateUserPageComponent {
  user = {
    firstname: '',
    lastname: '',
    mail: '',
    role: 'User',
    status: true,
    password: '',
    passwordRepeat: ''
  };
}
