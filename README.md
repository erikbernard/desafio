# Desafio Fullstack (Target)

Este é o ecossistema completo ("Monorepo") para o teste de Lógica, Algoritmos e Dashboard utilizando arquitetura baseada em Componentes e Micro-serviços.

O ecossistema é formado por duas partes (clique para acessar a documentação detalhada de cada projeto):
- 🌐 **[Frontend (Angular 21 & SCSS)](./challenge-questions/README.md)**
  - 🚀 **Live Demo (Produção):** [https://challenge-questions.vercel.app/](https://challenge-questions.vercel.app/)
- ⚙️ **[Backend (.NET 9 C# API)](./Desafio.Backend/README.md)** *(Já incluia seu README original de fábrica).*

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
