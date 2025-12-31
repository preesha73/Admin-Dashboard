import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Auth } from '../auth';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  imports: [MatTableModule, MatButtonModule, MatSelectModule, MatFormFieldModule, CommonModule],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class AdminComponent implements OnInit {
  users: any[] = [];
  displayedColumns: string[] = ['name', 'email', 'role', 'actions'];

  constructor(private http: HttpClient, private auth: Auth, private router: Router) {}

  ngOnInit() {
    if (!this.auth.isAdmin()) {
      this.router.navigate(['/dashboard']);
      return;
    }
    this.loadUsers();
  }

  loadUsers() {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${this.auth.getToken()}`);
    this.http.get('http://localhost:5000/api/admin/users', { headers }).subscribe({
      next: (data: any) => this.users = data,
      error: (err) => console.error(err)
    });
  }

  updateRole(userId: string, role: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${this.auth.getToken()}`);
    this.http.put(`http://localhost:5000/api/admin/users/${userId}`, { role }, { headers }).subscribe({
      next: () => this.loadUsers(),
      error: (err) => console.error(err)
    });
  }

  deleteUser(userId: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${this.auth.getToken()}`);
    this.http.delete(`http://localhost:5000/api/admin/users/${userId}`, { headers }).subscribe({
      next: () => this.loadUsers(),
      error: (err) => console.error(err)
    });
  }

  logout() {
    this.auth.logout();
  }
}
