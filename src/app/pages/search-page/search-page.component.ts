import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { User } from '../../data/interfaces/User';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-page',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    FormsModule
  ],
  templateUrl: './search-page.component.html',
  styleUrls: ['./search-page.component.scss']
})
export class SearchPageComponent {
  users: User[] = [
    { id: 1, firstname: 'John', lastname: 'Doe', mail: 'user1@mail.com', role: 'Admin', status: true },
    { id: 2, firstname: 'Jane', lastname: 'Smith', mail: 'user2@mail.com', role: 'User', status: true },
    { id: 3, firstname: 'Alice', lastname: 'Johnson', mail: 'user3@mail.com', role: 'HR', status: false },
    { id: 4, firstname: 'Bob', lastname: 'Brown', mail: 'user4@mail.com', role: 'User', status: true },
    { id: 5, firstname: 'Charlie', lastname: 'Black', mail: 'user5@mail.com', role: 'User', status: true },
  ];

  searchQuery: string = '';

  // Поиск пользователей
  get filteredUsers(): User[] {
    if (!this.searchQuery) return this.users;
    return this.users.filter(user =>
      user.firstname.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      user.lastname.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      user.mail.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  // Удаление пользователя
  deleteUser(id: number): void {
    this.users = this.users.filter(user => user.id !== id);
  }
}

