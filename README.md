# Nexus Academy

![Status](https://img.shields.io/badge/status-production-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## Visao Geral

Landing page institucional para escola de idiomas online. O projeto foca em conversao de leads para cursos de ingles, espanhol, frances e alemao, utilizando metodologia que combina Inteligencia Artificial com aulas ao vivo com professores nativos.

O site apresenta a proposta de valor da Nexus Academy: fluencia em 6 meses atraves de tres pilares (aulas 24/7, gamificacao e certificado internacional).

## Tecnologias Utilizadas

| Tecnologia | Descricao |
|------------|-----------|
| HTML5 | Estrutura semantica e acessivel |
| CSS3 | Estilizacao moderna com Custom Properties, Flexbox e Grid |
| JavaScript | Interatividade, animacoes e validacao de formularios |
| Google Fonts | Tipografia (Inter, Poppins) |
| Lucide Icons | Icones vetoriais SVG inline |

## Funcionalidades Chave

- Arquitetura Mobile-First com design responsivo
- Animacoes de scroll reveal para melhor UX
- Menu hamburger acessivel para dispositivos moveis
- Sistema de teste de nivel interativo
- Secao de depoimentos com prova social
- Otimizacao de imagens em formato WebP
- Icones SVG inline para performance e escalabilidade
- Meta tags Open Graph para compartilhamento em redes sociais

## Guia de Instalacao

### Pre-requisitos

Este e um projeto estatico. Nao requer Node.js ou dependencias.

### Desenvolvimento Local

1. Clone o repositorio:
```bash
git clone https://github.com/IsaqueCodeX/nexus-academy.git
cd nexus-academy
```

2. Abra o arquivo `index.html` no navegador ou utilize um servidor local:
```bash
# Usando Python
python -m http.server 8000

# Usando npx
npx serve .
```

3. Acesse `http://localhost:8000`

## Deploy

### Vercel

1. Importe o repositorio no [Vercel Dashboard](https://vercel.com/new)
2. Framework Preset: `Other`
3. Build Command: deixe vazio
4. Output Directory: `.`
5. Clique em **Deploy**

### GitHub Pages

1. Va em Settings > Pages
2. Source: `main` branch, pasta `/`
3. O site estara disponivel em `https://seu-usuario.github.io/nexus-academy/`

## Estrutura do Projeto

```
nexus-academy/
├── index.html          # Pagina principal
├── style.css           # Estilos globais
├── script.js           # JavaScript interativo
├── assets/
│   ├── favicon.svg     # Icone do site
│   └── imagens/        # Imagens otimizadas (WebP/PNG)
└── README.md
```

## Autor e Contato

| Campo | Informacao |
|-------|------------|
| Desenvolvedor | Isaque Santos (IsaqueCodeX) |
| Portfolio | [isaquesantosdev.com](https://isaquesantosdev.com/) |
| LinkedIn | [linkedin.com/in/isaque-santos-720b8b15a](https://www.linkedin.com/in/isaque-santos-720b8b15a) |

## Licenca

Este projeto esta sob a licenca MIT. Consulte o arquivo LICENSE para mais detalhes.
