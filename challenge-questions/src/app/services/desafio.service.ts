import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { FaturamentoDto, ResultadoFaturamentoDto, SomaResponse, FaturamentoResponse } from '../models/desafio.model';

@Injectable({
  providedIn: 'root'
})
export class DesafioService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getSomaResultado(): Observable<number> {
    return this.http.get<SomaResponse>(`${this.apiUrl}/Desafio/q1-soma`).pipe(
      map(response => response.resultado)
    );
  }

  processarFaturamento(dados: FaturamentoDto[]): Observable<ResultadoFaturamentoDto> {
    return this.http.post<FaturamentoResponse>(`${this.apiUrl}/Desafio/q3-faturamento`, dados).pipe(
      map(response => response.dados)
    );
  }
}

