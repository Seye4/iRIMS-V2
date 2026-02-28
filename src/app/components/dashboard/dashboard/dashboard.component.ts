import { Component } from '@angular/core';
import {
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexGrid,
  ApexPlotOptions,
  ApexTooltip,
  ApexXAxis,
  ApexYAxis,
  ApexStroke,
} from 'ng-apexcharts';

type MetricIcon = 'file' | 'trend' | 'check' | 'users';

type Metric = {
  label: string;
  value: string;
  icon: MetricIcon;
  trend: string;
};

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent {
  // ---- Data (same as React) ----
  data = [
    { name: 'Food', count: 4200 },
    { name: 'Drugs', count: 3100 },
    { name: 'Cosmetics', count: 1800 },
    { name: 'Medical Devices', count: 1200 },
    { name: 'Chemicals', count: 950 },
  ];

  metrics: Metric[] = [
    { label: 'Total Applications', value: '142,508', icon: 'file', trend: '+12% this month' },
    { label: 'Avg Review Time', value: '45 Days', icon: 'trend', trend: '-8% vs last year' },
    { label: 'Active Certificates', value: '28,491', icon: 'check', trend: '+450 new' },
    { label: 'Compliance Rate', value: '98.2%', icon: 'users', trend: 'High Excellence' },
  ];

  // ---- Chart config (ApexCharts) ----
  series: ApexAxisChartSeries = [
    {
      name: 'Count',
      data: this.data.map((d) => d.count),
    },
  ];

  chart: ApexChart = {
    type: 'bar',
    height: 400,
    toolbar: { show: false },
    animations: { enabled: true },
  };

  xaxis: ApexXAxis = {
    categories: this.data.map((d) => d.name),
    labels: {
      style: {
        colors: '#64748b',
        fontSize: '12px',
        fontWeight: 600 as any,
      },
    },
    axisBorder: { show: false },
    axisTicks: { show: false },
  };

  yaxis: ApexYAxis = {
    labels: {
      style: {
        colors: '#64748b',
        fontSize: '12px',
      },
    },
  };

  grid: ApexGrid = {
    borderColor: '#f1f5f9',
    strokeDashArray: 3,
    xaxis: { lines: { show: false } },
  };

  dataLabels: ApexDataLabels = {
    enabled: false,
  };

  stroke: ApexStroke = {
    show: false,
  };

  plotOptions: ApexPlotOptions = {
    bar: {
      columnWidth: '50px',
      borderRadius: 8,
      borderRadiusApplication: 'end',
      distributed: true, // lets us alternate colors per bar
    },
  };

  tooltip: ApexTooltip = {
    theme: 'light',
    style: { fontSize: '12px' },
    y: {
      formatter: (val: number) => `${val.toLocaleString()}`,
    },
  };

  // Alternating bar colors like your <Cell ...>
  colors: string[] = ['#004d2c', '#c5a059', '#004d2c', '#c5a059', '#004d2c'];

  // ---- Helpers ----
  isPositiveTrend(trend: string) {
    return trend.includes('+');
  }
}