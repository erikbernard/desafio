using Desafio.Backend.Models;

namespace Desafio.Backend.Services
{
    public interface IDesafioService
    {
        int CalcularSomaQuestao1();
        List<int> ObterProximosElementosQuestao2();
        ResultadoFaturamentoDto CalcularFaturamentoQuestao3(List<FaturamentoDto> faturamentos);
    }
}
