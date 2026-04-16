# Desafio 

O desafio original (proposto no PDF) consistia na resolução de cinco problemas práticos focados em lógica de programação e algoritmos.

Entregar apenas pequenos scripts que imprimem o resultado no console seria o básico. Para ir além e demonstrar capacidade técnica aplicável no mercado de trabalho, a solução foi arquitetada integrando duas camadas modernas (Frontend e Backend), simulando um produto real de software:

### 🧩 Como a solução foi abordada?
- ⚙️ **Backend (.NET 9):** Criamos uma API RESTful que recebe os parâmetros e centraliza as regras de negócio e cálculos das questões originais. Com isso isolamos a lógica. O projeto utiliza Injeção de Dependência, isolamento em rotas *(Controllers)*, e documentação do Swagger para expor endpoints focados nas lógicas do teste.

- 🌐 **Frontend (Angular 21 + SCSS):** Desenvolvemos uma interface *(Single Page Application)*, totalmente reativa. Com uma experiência interativa, o usuário visualiza e interage com as soluções do desafio. O Front-end consome a API `.NET` sob a rede para apresentar os resultados na tela, adotando boas práticas modernas *(ex: Standalone Components, Signals, Observables, etc)*.


🌐 **[Frontend (Angular 21 & SCSS)](./challenge-questions/README.md)**
  - 🚀 **Live Demo (Produção):** [https://challenge-questions.vercel.app/](https://challenge-questions.vercel.app/)

⚙️ **[Backend (.NET 9 C# API)](./Desafio.Backend/README.md)** *(Já incluia seu README original de fábrica).*

---

## 🐳 Executando tudo magicamente com o Docker Compose

Para evitar o incômodo de precisar dos SDKs do Angular e do `.NET 9` instalados localmente na sua máquina, este projeto foi inteiramente "containerizado" com Docker Multi-stage. Com apenas um comando a arquitetura inteira é iniciada e as portas conectadas.

Se você tem o Docker Desktop ou Engine instalados, siga os passos abaixo:

1. Abra seu terminal neste diretório raiz (`G:\.NET\desafio`).
2. Execute o comando orquestrador do docker-compose:
   ```bash
   docker-compose up --build -d
   ```
3. O Docker iniciará automaticamente a rotina:
   - Compilará o backend em C# via MSBuild e exporá através de um container ASP.NET oficial na porta **5051**.
   - Compilará o frontend utilizando `Node.js` otimizando para Prod, instalando no sevidor Web Nginx, rodando exposto na sua porta **4200**.
   - Integrará a rede interna vinculando a subida da Interface sob a espera da API `.NET`.

**Após finalizado no console, acesse:**
- Tela App: [http://localhost:4200](http://localhost:4200)
- Endpoints (para conferência manual): `http://localhost:5051/api/Desafio/...`

### Desligando o ambiente Docker
Quando quiser pausar e liberar memória, estando nesta mesma pasta dispare:
```bash
docker-compose down
```
