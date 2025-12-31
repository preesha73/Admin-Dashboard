import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Auth } from '../auth';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { ChartsComponent } from '../charts/charts';

@Component({
  selector: 'app-dashboard',
  imports: [MatButtonModule, CommonModule, ChartsComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent implements OnInit {
  analytics: any[] = [];
  user: any;

  constructor(private http: HttpClient, private auth: Auth, private router: Router) {}

  ngOnInit() {
    this.auth.user$.subscribe(user => this.user = user);
    this.loadAnalytics();
  }

  loadAnalytics() {
    console.log('Loading analytics...');
    // Use hardcoded sample data for testing
    this.analytics = [
      { date: new Date('2025-12-25'), activeUsers: 150, signUps: 20, sales: 750 },
      { date: new Date('2025-12-26'), activeUsers: 180, signUps: 25, sales: 900 },
      { date: new Date('2025-12-27'), activeUsers: 220, signUps: 30, sales: 1100 },
      { date: new Date('2025-12-28'), activeUsers: 250, signUps: 35, sales: 1250 },
      { date: new Date('2025-12-29'), activeUsers: 280, signUps: 40, sales: 1400 }
    ];
    console.log('Analytics data set:', this.analytics);
  }

  logout() {
    this.auth.logout();
  }

  goToAdmin() {
    if (this.auth.isAdmin()) {
      this.router.navigate(['/admin']);
    }
  }
}
