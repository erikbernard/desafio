import { Component, computed, signal, ChangeDetectionStrategy } from '@angular/core';
import { Q1SomaComponent } from './components/q1-soma/q1-soma.component';
import { Q2SequenciasComponent } from './components/q2-sequencias/q2-sequencias.component';
import { Q3FaturamentoComponent } from './components/q3-faturamento/q3-faturamento.component';
import { Q4BancoDadosComponent } from './components/q4-banco-dados/q4-banco-dados.component';
import { Q5ParadoxoComponent } from './components/q5-paradoxo/q5-paradoxo.component';
import { TabDesafio } from './models/desafio.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Q1SomaComponent,
    Q2SequenciasComponent,
    Q3FaturamentoComponent,
    Q4BancoDadosComponent,
    Q5ParadoxoComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly Tab = TabDesafio;

  menus = [
    { id: TabDesafio.Soma, title: '1. Lógica SOMA', icon: '🔢' },
    { id: TabDesafio.Sequencias, title: '2. Sequências', icon: '🧩' },
    { id: TabDesafio.Faturamento, title: '3. Faturamento', icon: '📊' },
    { id: TabDesafio.BancoDados, title: '4. Banco de Dados', icon: '🗄️' },
    { id: TabDesafio.ParadoxoCarro, title: '5. Paradoxo Carro', icon: '🚗' },
  ];

  activeTab = signal<TabDesafio>(TabDesafio.ParadoxoCarro);
  currentMenuTitle = computed(() => this.menus.find(m => m.id === this.activeTab())?.title || '');
}
