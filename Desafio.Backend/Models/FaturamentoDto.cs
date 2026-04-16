namespace Desafio.Backend.Models
{
    public class FaturamentoDto
    {
        public int Dia { get; set; }
        public double Valor { get; set; }
    }

    public class ResultadoFaturamentoDto
    {
        public double MenorFaturamento { get; set; }
        public double MaiorFaturamento { get; set; }
        public int DiasAcimaDaMedia { get; set; }
    }
}
