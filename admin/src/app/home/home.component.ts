import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, FormGroup } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { Chart, registerables } from 'chart.js';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {

  totalAdmin: number = 0;
  totalAdherant: number = 0;
  totalAnnonces: number = 0;
  totalCommentaires: number = 0;

  myGroup: FormGroup;

  private pieChart?: Chart;
  private barChart?: Chart;
  private timer: any;

  constructor(private router: Router, private service: CrudService) {
    this.myGroup = new FormGroup({
      firstName: new FormControl()
    });

    Chart.register(...registerables);
  }

  ngOnInit(): void {
    // First load
    this.loadStats();

    // Update every 5 seconds (real-time approximate)
    this.timer = setInterval(() => {
      this.loadStats();
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);

    // Cleanup chart (optional)
    if (this.pieChart) {
      this.pieChart.destroy();
      this.pieChart = undefined;
    }

    if (this.barChart) {
      this.barChart.destroy();
      this.barChart = undefined;
    }
  }

  loadStats() {
    forkJoin({
      admins: this.service.getadmin(),
      adherants: this.service.getadherant(),
      annonces: this.service.getAnnonces(),
      commentaires: this.service.getCommentaire()
    }).subscribe({
      next: ({ admins, adherants, annonces, commentaires }) => {
        this.totalAdmin = admins?.length || 0;
        this.totalAdherant = adherants?.length || 0;
        this.totalAnnonces = annonces?.length || 0;
        this.totalCommentaires = commentaires?.length || 0;

        this.renderOrUpdateCharts();
      },
      error: (err) => {
        console.error('Erreur loadStats:', err);
      }
    });
  }

  renderOrUpdateCharts() {
    const total =
      this.totalAdmin +
      this.totalAdherant +
      this.totalAnnonces +
      this.totalCommentaires;

    const percentageAdmin = total ? (this.totalAdmin / total) * 100 : 0;
    const percentageAdherant = total ? (this.totalAdherant / total) * 100 : 0;
    const percentageAnnonces = total ? (this.totalAnnonces / total) * 100 : 0;
    const percentageCommentaires = total ? (this.totalCommentaires / total) * 100 : 0;

    // Pie chart
    if (this.pieChart) {
      this.pieChart.data.datasets[0].data = [
        percentageAdmin,
        percentageAdherant,
        percentageAnnonces,
        percentageCommentaires
      ];
      this.pieChart.update();
    } else {
      this.pieChart = new Chart('percentageCanvas', {
        type: 'pie',
        data: {
          labels: ['Admin', 'Adherant', 'Annonces', 'Commentaires'],
          datasets: [{
            label: 'Pourcentage global',
            data: [
              percentageAdmin,
              percentageAdherant,
              percentageAnnonces,
              percentageCommentaires
            ],
            backgroundColor: [
              '#3498db', // Soft Blue for Admin
              '#2ecc71', // Soft Green for Adherant
              '#f39c12', // Warm Orange for Annonces
              '#9b59b6'  // Soft Purple for Commentaires
            ],
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'bottom' },
            title: { display: true, text: 'Pourcentage Admin / Adherant / Annonces / Commentaires' },
            tooltip: {
              callbacks: {
                label: (ctx) => `${ctx.label}: ${Number(ctx.raw)?.toFixed(1)} %`
              }
            }
          }
        }
      });
    }

    // Bar chart
    if (this.barChart) {
      this.barChart.data.datasets[0].data = [
        percentageAdmin,
        percentageAdherant,
        percentageAnnonces,
        percentageCommentaires
      ];
      this.barChart.update();
    } else {
      this.barChart = new Chart('barCanvas', {
        type: 'bar',
        data: {
          labels: ['Admin', 'Adherant', 'Annonces', 'Commentaires'],
          datasets: [{
            label: 'Pourcentage des Catégories',
            data: [
              percentageAdmin,
              percentageAdherant,
              percentageAnnonces,
              percentageCommentaires
            ],
            backgroundColor: [
              '#3498db', // Soft Blue for Admin
              '#2ecc71', // Soft Green for Adherant
              '#f39c12', // Warm Orange for Annonces
              '#9b59b6'  // Soft Purple for Commentaires
            ],
            borderColor: [
              '#2980b9', // Darker Blue for Admin
              '#27ae60', // Darker Green for Adherant
              '#e67e22', // Darker Orange for Annonces
              '#8e44ad'  // Darker Purple for Commentaires
            ],
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top' },
            title: { display: true, text: 'Répartition des Catégories en Pourcentage' },
            tooltip: {
              callbacks: {
                label: (ctx) => `${ctx.label}: ${Number(ctx.raw)?.toFixed(1)} %`
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: { stepSize: 10 }
            }
          }
        }
      });
    }
  }
}
