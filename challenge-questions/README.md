# Target Desafio - Challenge Questions

Este é o projeto front-end desenvolvido como parte da resolução técnica do desafio. O projeto foi construído empregando boas práticas de clean code, focando numa arquitetura extensível, componentizada e integrada a uma API construída sob a plataforma **.NET**.

🚀 **Live Demo / Produção:** [https://challenge-questions.vercel.app/](https://challenge-questions.vercel.app/)

## 🚀 Tecnologias Utilizadas

A aplicação explora recursos modernos para construção de SPA (Single Page Application):

- **Angular 21**: Framework front-end principal empregado no desenvolvimento.
- **TypeScript**: Estabilidade de tipagem forte e modelagem via _Interfaces/DTOs_.
- **Sass (SCSS)**: Pré-processador CSS implementado para flexibilidade de sintaxe, variáveis CSS genéricas e escopo encapsulado por componente.
- **RxJS**: Utilizado em conjunto o Angular Service para manipulação dos pipelines (*Observables*) e transformação de respostas HTTP da API `.NET`.
- **.NET Web API**: Backend consumido nos endpoints locais de faturamento e algoritmo matemático.

## ✨ Recursos Específicos & Arquitetura Moderna (Angular 21+)

O projeto adota paradigmas avançados do Angular sem as camadas pesadas de legado da framework, com foco total na performance:

- **Standalone Components**: Todo o sistema dispensa a burocracia do `NgModule`. Os componentes declaram de forma hermética seus próprios escopos e artefatos, sendo chamados diretamente no `app.ts` (`<app-q1-soma>`, etc.)
- **Angular Signals (`signal()`, `computed()`)**: A reatividade mudou de patamar. Construímos o modelo do front-end abandonando propriedades reativas nativas que dependem do interceptor *Zone.js*. Os observadores granulares foram usados para controlar trocas de abas e armazenar o estado das requisições backend.
- **Novo Control Flow (`@if`, `@for`)**: Ao invés do pacote padrão estrutural do `CommonModule` (`*ngIf`, `*ngFor`), aproveitamos a sintaxe embutida da *Engine* do Angular que é nativa no HTML por padrão. Isso permitiu reduzir o peso import do código.
- **Estratégia *OnPush***: Os componentes base atuam sob o comando `ChangeDetectionStrategy.OnPush`. Eles economizam processamento de memória local da árvore DOM porque bloqueiam _Change Detection_ redundantes desnecessários na tela.
- **HttpClient Simplificado**: Provisão modular através de `provideHttpClient()` direto na nova malha de configuração de aplicação no arquivo `app.config.ts`.

## 🛠️ Como Executar a Aplicação (Local)

São necessários dois passos vitais para vivenciar a aplicação em sua máxima capacidade. Precisamos rodar a interface e a **API Base** do C#.

### 1. Inicializando a API (.NET Backend)
Essencial para que a tela de Lógica de Soma e do Dashboard de Faturamento possa calcular dinamicamente.

Abra o terminal na pasta C# e dispare:
```bash
cd Desafio.Backend
dotnet run
```
Aguarde até que o console relate que a escuta `http://localhost:5051` ou sua API configurada foi inicializada (padrão C# portando CORS exposto pra uso local).

### 2. Rodando o Front-end (Angular)
Abra outra guia do terminal de comandos focando no root deste aplicativo:

```bash
cd challenge-questions
npm install
ng serve
```

Com o script online e compilado, no seu navegador favorito, navegue para:
`http://localhost:4200/`

---

*Feito com rigor técnico para a demonstração fullstack de Lógica, Algoritmos e UI Componentizada.*
