# Explorial — Viana do Castelo 🏙️

Uma aplicação web de exploração urbana gamificada sobre **Viana do Castelo**, baseada no jogo original Explorial do Porto.

## ✨ Funcionalidades

- **Multi-ecrã completo**: Boas-vindas → Criar equipa → Tutorial → 6 locais históricos → Pontuação final
- **Sistema de pontos** em tempo real, por jogador e equipa
- **Tipos de tarefas variadas**: escolha múltipla, verdadeiro/falso, escolha numérica, fotografia
- **Contador regressivo** em cada tarefa (5 minutos)
- **Tarefas de equipa** em painel deslizante
- **Explicações detalhadas** em cada resposta, certa ou errada
- **Classificação final** com sistema de avaliação por estrelas
- **Responsivo**: funciona em mobile e desktop (moldura de smartphone no computador)
- **Sem backend**: 100% frontend, funciona offline após carregamento

## 🗺️ Locais incluídos

1. **Basílica de Santa Luzia** — Santuário neogótico no Monte de Santa Luzia
2. **Praça da República** — Coração histórico com fonte manuelina de 1554
3. **Museu do Traje** — Trajes bordados e identidade vianense
4. **Ponte Eiffel** — Projetada pelo ateliê de Gustave Eiffel (1878)
5. **Festa da Agonia** — A maior romaria do Minho
6. **Castelo de Santiago da Barra** — Fortaleza do século XVI

## 🚀 Como correr localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) versão 16 ou superior
- npm (incluído com o Node.js)

### Passo a passo

```bash
# 1. Entra na pasta do projeto
cd viana-explorial

# 2. Instala as dependências
npm install

# 3. Arranca o servidor de desenvolvimento
npm start
```

A aplicação abre automaticamente em **http://localhost:3000** no teu browser.

### Compilar para produção

```bash
npm run build
```

Gera a pasta `build/` com os ficheiros otimizados prontos para deploy.

### Deploy simples (opcional)

```bash
npm install -g serve
serve -s build
```

## 🗂️ Estrutura do projeto

```
viana-explorial/
├── public/
│   └── index.html          # HTML base, imports de fontes Google
├── src/
│   ├── index.js            # Ponto de entrada React
│   ├── index.css           # Todos os estilos (design system laranja)
│   ├── App.js              # Lógica principal, todos os ecrãs
│   └── gameData.js         # Dados dos locais, tarefas e tutorial
└── package.json
```

## 🎨 Design

- **Cor primária**: Laranja #F5A623 (idêntico ao original)
- **Tipografia**: Nunito (Google Fonts) — arredondada e amigável
- **Mobile-first**: max-width 430px centrado em desktop com sombra
- **Idioma**: Português europeu (pt-PT)

## ✏️ Personalizar

Para adicionar ou editar locais e tarefas, edita o ficheiro `src/gameData.js`.

Cada localização segue esta estrutura:
```js
{
  id: "id-unico",
  name: "Nome do Local",
  emoji: "🏛️",
  hint: "Dica de navegação para encontrar o local",
  description: "Texto informativo sobre o local...",
  source: "fonte.pt",
  tasks: [
    {
      id: "t1",
      type: "multiple_choice", // ou "true_false" ou "number_choice"
      question: "A pergunta aqui?",
      options: ["Opção A", "Opção B", "Opção C", "Opção D"],
      correct: 1,  // índice da opção correta (0-based)
      points: 850,
      explanation: "Explicação após a resposta."
    }
  ]
}
```

## 📄 Licença

Projeto educativo / demonstrativo. Conteúdo sobre Viana do Castelo baseado em fontes públicas.
