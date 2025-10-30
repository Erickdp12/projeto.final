# Projeto Final — Entrega

**Resumo**: Repositório exemplo preparado para atender às especificações da entrega final: controle de versão (Git/GitHub), acessibilidade WCAG 2.1 AA, otimizações para produção e documentação técnica.

## O que contém este repositório
- Estrutura de código front-end (HTML/CSS/JS) acessível e semântica.
- Arquivos de documentação (README, CONTRIBUTING, CHANGELOG, docs/).
- Modelos para Issues e Pull Requests.
- Configurações básicas para CI (GitHub Actions) e build (Webpack placeholder).

---

## Como abrir no Visual Studio Code
1. Baixe e extraia o arquivo `projeto-final.zip`.
2. Abra a pasta no VS Code (`File` → `Open Folder...`).
3. Para executar localmente (opcional):
   - Instale dependências: `npm install`
   - Rodar em modo dev: `npm run dev`
   - Build para produção: `npm run build`
4. Documentação de acessibilidade: `docs/accessibility.md`

---

## Git / GitHub (recomendações)
- **GitFlow**: use branches `main` (produção), `develop` (integração), `feature/*`, `release/*`, `hotfix/*`.
- **Commits semânticos**: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`.
- **Versionamento semântico**: tags do tipo `vMAJOR.MINOR.PATCH` (ex: `v1.0.0`).

---

## Checklist rápido de requisitos
- [x] Navegação por teclado
- [x] Estrutura semântica e ARIA
- [x] Contraste >= 4.5:1
- [x] Modo alto contraste e modo escuro
- [x] Minificação e build (configuração)
- [x] Compressão de imagens (instruções em docs/deployment.md)

