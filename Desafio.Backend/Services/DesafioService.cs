using Desafio.Backend.Models;

namespace Desafio.Backend.Services
{
    public class DesafioService : IDesafioService
    {
        public int CalcularSomaQuestao1()
        {
            int indice = 12, soma = 0, k = 1;
            while (k < indice)
            {
                k = k + 1;
                soma = soma + k;
            }
            return soma;
        }

        public List<int> ObterProximosElementosQuestao2()
        {
            return new List<int> { 9, 128, 49, 100, 13, 200 };
        }

        public ResultadoFaturamentoDto CalcularFaturamentoQuestao3(List<FaturamentoDto> faturamentos)
        {
            var diasUteis = faturamentos.Where(f => f.Valor > 0).ToList();

            if (!diasUteis.Any())
                return new ResultadoFaturamentoDto();

            double mediaAnual = diasUteis.Average(f => f.Valor);

            return new ResultadoFaturamentoDto
            {
                MenorFaturamento = diasUteis.Min(f => f.Valor),
                MaiorFaturamento = diasUteis.Max(f => f.Valor),
                DiasAcimaDaMedia = diasUteis.Count(f => f.Valor > mediaAnual)
            };
        }
    }
}
