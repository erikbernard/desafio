# Desafio Técnico - Backend (.NET)

Este projeto contém a resolução de um Desafio Técnico de programação para backend. Trata-se de uma API RESTful construída com tecnologias modernas da Microsoft, focada em boas práticas, Injeção de Dependência e tratamento de erros.

### Desafios Técnicos Abordados:



🌐 **Swagger Demo (Produção):** [https://testedesafio.runasp.net/swagger/index.html](https://testedesafio.runasp.net/swagger/index.html)

## 🚀 Tecnologias Utilizadas e Versões

- **Framework:** .NET 9.0
- **Linguagem:** C#
- **Arquitetura:** API REST com padrão Controller / Service
- **Documentação da API:** Swagger (Swashbuckle.AspNetCore v10.1.7)
- **Formato de Comunicação:** JSON

## 🛠️ Como Instalar e Executar (Instalação)

### Pré-requisitos
- Ter o [.NET 9.0 SDK](https://dotnet.microsoft.com/download/dotnet/9.0) instalado em sua máquina.
- (Opcional) Uma IDE como Visual Studio 2022 ou Visual Studio Code.

### Passo a Passo

1. **Clone do repositório** (se aplicável) e navegue até a pasta:
   ```bash
   git clone https://github.com/erikbernard/desafio
   cd .\desafio\Desafio.Backend
   ```
   
2. **Restaurar os pacotes dependentes**:
   Na pasta raiz do projeto, execute o comando abaixo para baixar as dependências pelo NuGet:
   ```bash
   dotnet restore
   ```

3. **Executar a aplicação**:
   ```bash
   dotnet run
   ```

4. **Acessar a documentação interativa (Swagger)**:
   Acesse a URL local gerada no terminal pelo navegador, geralmente adicionando o sufixo `/swagger`.
   *Exemplo:* `http://localhost:<porta>/swagger`

---

## 📡 Endpoints e Exemplos

A API disponibiliza os seguintes endpoints para avaliação:

### 1. Questão 1 - Cálculo da Soma
Processa e retorna o valor acumulado (SOMA) correspondente à lógica de iteração até o índice definido.

- **URL:** `/api/Desafio/q1-soma`
- **Método:** `GET`
- **Exemplo de Requisição (cURL):**
  ```bash
  curl -X GET "http://localhost:<porta>/api/Desafio/q1-soma" -H "accept: application/json"
  ```
- **Exemplo de Resposta (Status 200 OK):**
  ```json
  {
    "sucesso": true,
    "resultado": 77
  }
  ```

---

### 2. Questão 3 - Faturamento Diário
Recebe uma lista de faturamentos e calcula: o menor valor (maior que 0), o maior valor, e o número de dias em que o faturamento superou a média do mês (ignorando os dias zerados/sem faturamento).

- **URL:** `/api/Desafio/q3-faturamento`
- **Método:** `POST`
- **Corpo da Requisição (JSON):**
  ```json
  [
    { "dia": 1, "valor": 22174.16 },
    { "dia": 2, "valor": 24537.66 },
    { "dia": 3, "valor": 0.0 },
    { "dia": 4, "valor": 26139.61 },
    { "dia": 5, "valor": 0.0 }
  ]
  ```
- **Exemplo de Requisição (cURL):**
  ```bash
  curl -X POST "http://localhost:<porta>/api/Desafio/q3-faturamento" \
       -H "accept: application/json" \
       -H "Content-Type: application/json" \
       -d '[{"dia":1,"valor":22174.16},{"dia":2,"valor":24537.66},{"dia":3,"valor":0.0}]'
  ```
- **Exemplo de Resposta (Status 200 OK):**
  ```json
  {
    "sucesso": true,
    "dados": {
      "menorFaturamento": 22174.16,
      "maiorFaturamento": 26139.61,
      "diasAcimaDaMedia": 1
    }
  }
  ```
  *(Nota: dependendo dos valores passados, os resultados variam de acordo com as regras de negócio.)*
