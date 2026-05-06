# Portfolio Specification — Daniel B. G. Gonçalves

## Visão Geral

| Campo | Valor |
|---|---|
| Nome no site | Daniel B. G. Gonçalves |
| Cargo/título | Solutions Architect · Pre-Sales |
| Localização | São Paulo, SP, Brasil |
| LinkedIn | linkedin.com/in/danielbgg |
| GitHub | github.com/danielbgg |
| Idiomas do site | Português + Inglês (toggle PT/EN) |
| Tipo de layout | Single-page com scroll suave |
| Público-alvo | Recrutadores |

---

## Stack Técnica

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 14 (App Router) |
| Estilo | Tailwind CSS |
| Dados do GitHub | GitHub REST API (fetch no build + ISR) |
| Deploy inicial | Local (`npm run dev`) |
| Internacionalização | i18n manual via arquivos JSON (pt/en) |

---

## Tema Visual

**Estilo:** Minimalista e clean — muito espaço em branco, tipografia forte, sem elementos decorativos excessivos.

### Paleta de Cores

| Token | Hex | Uso |
|---|---|---|
| `background` | `#F8FAFC` | Fundo principal |
| `surface` | `#F1F5F9` | Cards, seções alternadas |
| `border` | `#E2E8F0` | Divisores, bordas |
| `text-primary` | `#1E293B` | Títulos, corpo principal |
| `text-secondary` | `#64748B` | Subtítulos, labels |
| `accent` | `#475569` | Links, destaques, botões |
| `accent-hover` | `#334155` | Hover de elementos interativos |

### Tipografia

| Elemento | Fonte | Peso |
|---|---|---|
| Títulos | Inter ou Geist (Google Fonts) | 700 |
| Corpo | Inter | 400 |
| Código / badges | JetBrains Mono | 400 |

---

## Estrutura de Seções

### 1. Hero

- Texto de abertura: nome em destaque, cargo/título
- Subtítulo curto: 1 linha descrevendo o perfil
- Dois botões: **Ver Projetos** (âncora) + **LinkedIn** (link externo)
- Sem foto — foco em texto e tipografia

**Conteúdo sugerido (PT):**
> **Daniel B. G. Gonçalves**
> Solutions Architect · Pre-Sales
>
> *25+ anos em tecnologia. Especialista em arquitetura de dados, MongoDB e soluções em nuvem — traduzindo complexidade técnica em valor de negócio.*

**Conteúdo sugerido (EN):**
> **Daniel B. G. Gonçalves**
> Solutions Architect · Pre-Sales
>
> *25+ years in technology. Specialist in data architecture, MongoDB, and cloud solutions — translating technical complexity into business value.*

---

### 2. Sobre Mim

Parágrafo de 3–4 linhas. Tom: profissional, direto, primeira pessoa.

**Sugestão (PT):**
> Sou um profissional de TI com mais de 25 anos de experiência, atuando atualmente como Solutions Architect na MongoDB. Ao longo da minha carreira passei por empresas como Red Hat, Antikytera e WSO2, onde atuei como CTO, manager e diretor de arquitetura — sempre na interseção entre tecnologia e negócio. Sou apaixonado por traduzir arquiteturas complexas em soluções claras para times técnicos e tomadores de decisão. Já fui speaker na JavaOne em 2004 e 2012.

**Sugestão (EN):**
> I'm an IT professional with over 25 years of experience, currently working as a Solutions Architect at MongoDB. Throughout my career I've held roles as CTO, Solutions Architect Manager, and Director at companies like Red Hat, Antikytera, and WSO2 — always at the intersection of technology and business. I'm passionate about translating complex architectures into clear, compelling solutions for both technical teams and decision-makers. I was a speaker at JavaOne in 2004 and 2012.

> ⚠️ **Revisar:** confirme se o texto reflete bem sua trajetória antes de usar.

---

### 3. Habilidades / Stack

Layout em grid de badges ou cards agrupados por categoria.

#### Arquitetura & Cloud
`Solution Architecture` · `Pre-Sales` · `AWS` · `Cloud-Native` · `Enterprise Architecture`

#### Dados & Banco de Dados
`MongoDB` · `MongoDB Atlas` · `Data Modeling` · `Aggregation Framework` · `RDBMS Migration` · `Time Series`

#### Desenvolvimento
`Python` · `Java` · `JavaScript / Node.js` · `TypeScript` · `REST APIs` · `Docker`

#### Integração & Middleware
`Red Hat JBoss` · `Apache Camel` · `WSO2 Choreo` · `Ballerina`

#### Boas Práticas & Frameworks
`ITIL v2` · `COBIT v4.1` · `Outbox Pattern` · `RAG (Retrieval-Augmented Generation)`

#### Idiomas
`Português (nativo)` · `Inglês (avançado)` · `Espanhol (básico)`

---

### 4. Experiência Profissional

Timeline vertical, card por empresa (ordem cronológica inversa).

| Empresa | Cargo | Período | Descrição |
|---|---|---|---|
| **MongoDB** | Solutions Architect | Out 2023 – Presente | Atuação em pré-vendas, apresentações técnicas, provas de conceito e apoio ao time comercial na venda de soluções MongoDB Atlas. |
| **WSO2** | Solutions Architect Director | Abr 2022 – Set 2023 | Liderança técnica de pré-vendas na plataforma Choreo, integrações cloud-native, criação de demos e enablement técnico. |
| **Antikytera e-Technologies** | CTO | Mar 2020 – Abr 2022 | Direção técnica da empresa, definição de estratégia de produto, arquitetura de soluções e liderança de times de engenharia. |
| **Red Hat** | Solutions Architect Manager | Abr 2016 – Mar 2020 | Gestão de equipe de arquitetos de soluções, especialização em middleware JBoss e integração com Apache Camel. Red Hat Delivery Specialist. |

---

### 5. Projetos (GitHub)

Cards gerados dinamicamente via GitHub API. Exibir: nome, descrição, linguagem, estrelas, link para o repo.

#### Projetos em Destaque (pinned)

| Repo | Descrição | Linguagem |
|---|---|---|
| `mdb-rag` | How to create RAG with MongoDB Atlas | Python |
| `mdb-outbox` | How to implement Outbox pattern with MongoDB | Java |
| `mdb-ai-agents` | AI Agents demos | Python |
| `langchain` | LangChain demos | Python |
| `mdb-mern` | MERN Stack Tutorial | JavaScript |
| `mdb-rdbms-migration-lab` | RDBMS Migration Lab | JavaScript |

> Demais repositórios listados em grid menor abaixo dos destaques, com filtro por linguagem.

---

### 6. Por que me Contratar

3–4 cards com ícone, título e 1 frase. Tom direto e objetivo.

| Título | Descrição |
|---|---|
| **Visão técnica + negócio** | Capacidade de dialogar com CTOs e CEOs com a mesma profundidade — do diagrama de arquitetura ao slide executivo. |
| **25+ anos de experiência** | Histórico em empresas de referência global (MongoDB, Red Hat, WSO2) com passagem por CTO, Manager e Director — visão completa do ciclo de tecnologia. |
| **Comunicação e presença** | Speaker na JavaOne em 2004 e 2012. Experiência comprovada em apresentações técnicas para audiências internacionais. |
| **Perfil hands-on** | Não apenas apresenta — desenvolve. Projetos reais no GitHub demonstram domínio prático das tecnologias que arquiteta. |

---

### 7. Contato

Seção minimalista com texto curto e link para o LinkedIn.

**Texto (PT):** *Quer conversar sobre uma oportunidade? Estou disponível pelo LinkedIn.*
**Texto (EN):** *Interested in a conversation? Reach out on LinkedIn.*

- Botão: **LinkedIn →** (link externo para linkedin.com/in/danielbgg)
- Sem formulário de contato (mantém simplicidade)

---

## Internacionalização (i18n)

Toggle PT / EN fixo no header (canto superior direito). Todo o conteúdo textual vem de arquivos:

```
/locales/pt.json
/locales/en.json
```

GitHub API retorna dados em inglês por padrão — manter assim para ambos idiomas.

---

## Estrutura de Arquivos (Next.js)

```
/
├── app/
│   ├── layout.tsx          # Layout raiz, fonte, metadata
│   ├── page.tsx            # Página principal (todas as seções)
│   └── globals.css
├── components/
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx        # Consome GitHub API
│   ├── WhyHireMe.tsx
│   ├── Contact.tsx
│   └── Navbar.tsx          # Toggle PT/EN + scroll spy
├── locales/
│   ├── pt.json
│   └── en.json
├── lib/
│   └── github.ts           # Fetch GitHub repos
└── public/
```

---

## Pendências Antes de Construir

- [ ] Revisar e aprovar textos sugeridos de Hero e Sobre Mim
- [ ] Confirmar lista final de projetos em destaque do GitHub
- [ ] Confirmar descrições de cada cargo (pode editar os textos sugeridos)
