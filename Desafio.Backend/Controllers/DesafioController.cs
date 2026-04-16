using Desafio.Backend.Models;
using Desafio.Backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace Desafio.Backend.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Produces("application/json")]
    public class DesafioController : ControllerBase
    {
        private readonly IDesafioService _desafioService;
        private readonly ILogger<DesafioController> _logger;

        public DesafioController(IDesafioService desafioService, ILogger<DesafioController> logger)
        {
            _desafioService = desafioService;
            _logger = logger;
        }

        /// <summary>
        /// Questão 1: Processa o algoritmo de iteração e retorna o valor acumulado da soma.
        /// </summary>
        /// <remarks>
        /// Este endpoint executa a seguinte lógica matemática definida no desafio:
        /// 
        ///     int INDICE = 12, SOMA = 0, K = 1;
        ///     enquanto K &lt; INDICE faça
        ///     { 
        ///         K = K + 1; 
        ///         SOMA = SOMA + K; 
        ///     }
        ///     imprimir(SOMA);
        /// 
        /// **Explicação do processo passo a passo:**
        /// - O laço inicia com `K = 1` e executa enquanto `K &lt; 12`.
        /// - A cada iteração do laço, `K` é incrementado em 1 e depois adicionado à variável `SOMA`.
        /// - Os valores acumulados formam a seguinte progressão: 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10 + 11 + 12.
        /// - O resultado final esperado da progressão aritmética e que é retornado pela API é **77**.
        /// </remarks>
        /// <response code="200">Operação concluída com sucesso. Retorna o valor matemático final da variável SOMA.</response>
        /// <response code="500">Ocorreu um erro interno no servidor durante o processamento do algoritmo.</response>
        [HttpGet("q1-soma")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        public IActionResult GetSoma()
        {
            try
            {
                _logger.LogInformation("Iniciando processamento da Questão 1 (Soma).");

                var resultado = _desafioService.CalcularSomaQuestao1();

                return Ok(new { sucesso = true, resultado });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro inesperado ao calcular a soma da Questão 1.");

                return StatusCode(StatusCodes.Status500InternalServerError, new
                {
                    sucesso = false,
                    erro = "Ocorreu um erro interno ao processar a solicitação.",
                    detalhes = "Verifique os logs do servidor para mais detalhes."
                });
            }
        }

        /// <summary>
        /// Questão 3: Calcula métricas baseadas no faturamento diário anual.
        /// </summary>
        /// <remarks>
        /// Exemplo de corpo da requisição (JSON):
        /// 
        ///     [
        ///       { "dia": 1, "valor": 22174.16 },
        ///       { "dia": 2, "valor": 24537.66 },
        ///       { "dia": 3, "valor": 0.0 }
        ///     ]
        /// 
        /// **Regras de Negócio:**
        /// - Dias com valor `0` (finais de semana/feriados) são ignorados no cálculo da média.
        /// </remarks>
        /// <param name="faturamentos">Lista de faturamento contendo o dia e o valor respectivo.</param>
        /// <response code="200">Cálculos realizados com sucesso (Menor, Maior e Dias acima da média).</response>
        /// <response code="400">Dados de entrada ausentes ou com formato/valores inválidos.</response>
        /// <response code="500">Ocorreu um erro interno no servidor.</response>
        [HttpPost("q3-faturamento")]
        [ProducesResponseType(typeof(ResultadoFaturamentoDto), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status500InternalServerError)]
        public IActionResult ProcessarFaturamento([FromBody] List<FaturamentoDto> faturamentos)
        {
            try
            {
                _logger.LogInformation("Recebendo dados de faturamento para processamento (Questão 3).");

                if (faturamentos == null || !faturamentos.Any())
                {
                    _logger.LogWarning("A requisição foi rejeitada: Dados de faturamento nulos ou vazios.");
                    return BadRequest(new
                    {
                        sucesso = false,
                        erro = "Dados inválidos.",
                        detalhes = "A lista de faturamento enviada não pode ser nula ou estar vazia."
                    });
                }

                if (faturamentos.Any(f => f.Dia <= 0 || f.Dia > 365))
                {
                    _logger.LogWarning("A requisição foi rejeitada: Contém dias fora do intervalo 1-365.");
                    return BadRequest(new
                    {
                        sucesso = false,
                        erro = "Inconsistência nos dados.",
                        detalhes = "Existem registros com dias inválidos. O dia do faturamento deve estar entre 1 e 365."
                    });
                }

                if (faturamentos.Any(f => f.Valor < 0))
                {
                    _logger.LogWarning("A requisição foi rejeitada: Contém valores de faturamento negativos.");
                    return BadRequest(new
                    {
                        sucesso = false,
                        erro = "Inconsistência nos dados.",
                        detalhes = "O valor de faturamento diário não pode ser negativo."
                    });
                }

                var resultado = _desafioService.CalcularFaturamentoQuestao3(faturamentos);

                _logger.LogInformation("Processamento da Questão 3 concluído com sucesso.");

                return Ok(new
                {
                    sucesso = true,
                    dados = resultado
                });
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro inesperado ao processar os dados de faturamento.");

                return StatusCode(StatusCodes.Status500InternalServerError, new
                {
                    sucesso = false,
                    erro = "Ocorreu um erro interno ao processar os dados.",
                    detalhes = "Nossa equipe técnica já foi notificada. Tente novamente mais tarde."
                });
            }
        }
    }
}