import { Component, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { DesafioService } from '../../services/desafio.service';

@Component({
  selector: 'app-q1-soma',
  standalone: true,
  imports: [],
  templateUrl: './q1-soma.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Q1SomaComponent {
  q1Result = signal<number | null>(null);
  private desafioService = inject(DesafioService);

  executarQ1() {
    this.desafioService.getSomaResultado().subscribe(resultado => {
      this.q1Result.set(resultado);
    });
  }
}
