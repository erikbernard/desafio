import { Component, signal, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-q5-paradoxo',
  standalone: true,
  imports: [],
  templateUrl: './q5-paradoxo.component.html',
  styleUrl: './q5-paradoxo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Q5ParadoxoComponent {
  q5Animado = signal(false);
  q5Calculo = signal(false);

  animarQ5() {
    this.q5Animado.set(true);
  }

  mostrarCalculoQ5() {
    this.q5Calculo.set(true);
  }
}
