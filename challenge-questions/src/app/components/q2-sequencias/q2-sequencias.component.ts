import { Component, signal, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-q2-sequencias',
  standalone: true,
  imports: [],
  templateUrl: './q2-sequencias.component.html',
  styleUrl: './q2-sequencias.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Q2SequenciasComponent {
  secuencias = signal([
    { letra: 'a', valores: '1, 3, 5, 7, ...', proximo: '9', explicacao: 'Números ímpares (+2).', revelado: false },
    { letra: 'b', valores: '2, 4, 8, 16, 32, 64, ...', proximo: '128', explicacao: 'Potências de 2 (Multiplica por 2).', revelado: false },
    { letra: 'c', valores: '0, 1, 4, 9, 16, 25, 36, ...', proximo: '49', explicacao: 'Quadrados perfeitos (0², 1², 2², 3²... 7²).', revelado: false },
    { letra: 'd', valores: '4, 16, 36, 64, ...', proximo: '100', explicacao: 'Quadrados dos números pares (2², 4², 6², 8², 10²).', revelado: false },
    { letra: 'e', valores: '1, 1, 2, 3, 5, 8, ...', proximo: '13', explicacao: 'Sequência de Fibonacci (soma dos dois anteriores: 5+8).', revelado: false },
    { letra: 'f', valores: '2, 10, 12, 16, 17, 18, 19, ...', proximo: '200', explicacao: 'Números que começam com a letra "D" em português (Dois, Dez... Duzentos).', revelado: false },
  ]);

  revelarSeq(index: number) {
    this.secuencias.update(seqs => {
      seqs[index].revelado = true;
      return [...seqs];
    });
  }

  revelarTodasSeq() {
    this.secuencias.update(seqs => seqs.map(s => ({ ...s, revelado: true })));
  }
}
