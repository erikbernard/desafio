export enum TabDesafio {
  Soma = 1,
  Sequencias = 2,
  Faturamento = 3,
  BancoDados = 4,
  ParadoxoCarro = 5
}

export interface FaturamentoDto {
  dia: number;
  valor: number;
}

export interface ResultadoFaturamentoDto {
  menorFaturamento: number;
  maiorFaturamento: number;
  diasAcimaDaMedia: number;
}

export interface SomaResponse {
  sucesso: boolean;
  resultado: number;
}

export interface FaturamentoResponse {
  sucesso: boolean;
  dados: ResultadoFaturamentoDto;
}

