# Acessibilidade (WCAG 2.1 - Nível AA)

Lista de verificação e notas de implementação:

- **Navegação por teclado**: todos os elementos interativos são alcançáveis por tab. Navegação por setas na barra principal.
- **Estrutura semântica**: uso de `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
- **ARIA**: landmarks e labels adicionados (`role="banner"`, `aria-label`, `aria-labelledby`).
- **Contraste**: cores definidas com contraste >= 4.5:1 para texto normal. (Ferramenta recomendada: Axe, Lighthouse)
- **Leitores de tela**: foco inicial no main (`tabindex="-1"`) e descrições textuais em controles.
- **Modos**: modo escuro e alto contraste ativáveis via botões (persistência via localStorage).
- **Teste manual recomendado**:
  - Navegar apenas com teclado (Tab, Enter, Arrow keys).
  - Usar NVDA (Windows) ou VoiceOver (macOS) para validar leitura.
  - Executar Lighthouse / Axe e documentar resultados.
