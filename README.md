# 📊 Dashboard de Gestão de Projetos & Acompanhamento de Interações

Este é um sistema visual e interativo para gerenciamento de projetos e acompanhamento de interações diárias com clientes. Ele une o controle operacional da semana (segunda a sexta) com um dashboard analítico integrado de performance, tudo projetado de forma dinâmica e autoajustável.

---

## 🚀 Como Iniciar

O projeto foi desenvolvido com foco em praticidade e leveza. **Não é necessário instalar dependências, servidores ou realizar processos complexos de build.**

Para rodar a aplicação localmente, basta:

1. Clonar este repositório ou baixar os arquivos.
2. Localizar o arquivo **`index.html`** na raiz do projeto.
3. Dar um duplo clique no arquivo para abri-lo diretamente no seu navegador de preferência (Chrome, Edge, Firefox, etc.).

---

## 🎯 Principais Funcionalidades

### 📈 Dashboard Analítico (Guia de Gráficos)
O dashboard compila os dados e apresenta os seguintes indicadores visuais idênticos ao modelo planejado:
* **Gráfico Geral (% Concluída):** Relação de progresso de cada projeto com legenda de cores inteligente
* **Gráfico STMGO (Projetos Internos):** Visualização em barras azuis focada nos projetos internos.
* **Projetos Relâmpagos (Semáforo):** Gráfico em barras pretas para identificar rapidamente os projetos de tiro curto.
* **Cards de Alerta:** Destaques rápidos para projetos com "Prazo Vencido" ou "Sem Interação há 7 dias".

### 🛠️ Gestão Operacional & Tabela Dinâmica
* **Acompanhamento de SEG a SEX:** Grid de checkboxes para marcar interações, com a confirmação de resposta ("R") integrada.
* **Layout Autoajustável:** Campos de texto que se expandem dinamicamente conforme você escreve (Etapa Atual, Responsável e Impedimentos).
* **Filtros Rápidos:** Filtragem em tempo real por Prioridade (Alta, Média, Baixa) e Tipo de Projeto (Normal, Rápido, Super Rápido).
* **Sidebar de Relatório:** Botão "Ver Relatório Completo" que abre uma barra lateral com todos os detalhes do projeto, link do SharePoint e histórico de notas.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5** - Estruturação semântica dos dados.
* **CSS3 / TailwindCSS** - Estilização moderna e componentes flexíveis (Auto Layout / Flexbox).
* **JavaScript (Vanilla)** - Lógica de interatividade dos gráficos, filtros, edição de textos e abertura da sidebar.

---

Desenvolvido para simplificar o acompanhamento diário e trazer clareza nas tomadas de decisão. Se tiver sugestões ou encontrar algum bug, sinta-se à vontade para abrir uma *Issue* ou enviar um *Pull Request*! 🚀
