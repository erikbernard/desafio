import { Component, signal, inject, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { DesafioService } from '../../services/desafio.service';
import { FaturamentoDto, ResultadoFaturamentoDto } from '../../models/desafio.model';

@Component({
  selector: 'app-q3-faturamento',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './q3-faturamento.component.html',
  styleUrl: './q3-faturamento.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Q3FaturamentoComponent {
  faturamentoResultados = signal<ResultadoFaturamentoDto | null>(null);
  private desafioService = inject(DesafioService);

  private readonly DIAS_DO_ANO = 365;

  gerarEProcessarFaturamento() {
    const dadosAno: FaturamentoDto[] = [];
    for(let i = 1; i <= this.DIAS_DO_ANO; i++) {
      const isFimDeSemana = (i % 7 === 0 || i % 7 === 6);
      const randomValue = (Math.random() * 5000) + 1000;
      const valor = isFimDeSemana ? 0 : Number(randomValue.toFixed(2));
      dadosAno.push({ dia: i, valor });
    }

    this.desafioService.processarFaturamento(dadosAno).subscribe({
      next: (resultado) => {
        this.faturamentoResultados.set(resultado);
      },
      error: (err) => {
        console.error('Erro ao conectar ao .NET', err);
      }
    });
  }
}
