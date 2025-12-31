import { Component, Input, OnChanges } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

Chart.register(...registerables);

@Component({
  selector: 'app-charts',
  imports: [BaseChartDirective],
  templateUrl: './charts.html',
  styleUrl: './charts.scss',
})
export class ChartsComponent implements OnChanges {
  @Input() analytics: any[] = [];

  public barChartOptions = {
    responsive: true,
    scales: {
      x: {
        grid: {
          display: false, // Remove vertical grid lines
        },
        ticks: {
          color: '#9ca3af', // Light gray text for dark theme
        },
      },
      y: {
        grid: {
          display: false, // Remove horizontal grid lines
        },
        ticks: {
          color: '#9ca3af', // Light gray text for dark theme
        },
      },
    },
    plugins: {
      legend: {
        labels: {
          color: '#e5e7eb', // Light text for legend
        },
      },
    },
  };
  public barChartLabels: string[] = [];
  public barChartType: any = 'bar';
  public barChartLegend = true;
  public barChartData: any[] = [
    { data: [] as number[], label: 'Active Users' },
    { data: [] as number[], label: 'Sign-ups' },
    { data: [] as number[], label: 'Sales' }
  ];

  ngOnChanges() {
    this.updateChart();
  }

  updateChart() {
    this.barChartLabels = this.analytics.map(a => new Date(a.date).toLocaleDateString());
    this.barChartData[0].data = this.analytics.map(a => a.activeUsers);
    this.barChartData[1].data = this.analytics.map(a => a.signUps);
    this.barChartData[2].data = this.analytics.map(a => a.sales);
  }
}
