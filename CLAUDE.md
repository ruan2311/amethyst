# Amethyst

Karaokê para Windows feito em Electron com JavaScript puro, sem etapa de build da interface. Os projetos do Ruan têm nomes de pedras e gemas (Onix = launcher de TV, Amethyst, Opala = bot de WhatsApp). A estrutura do código está descrita no README.

## Sincronia (celular + PC)
- Este projeto é editado no celular (Termux) e no PC (WSL + VS Code).
- Ao abrir a sessão, um hook em `.claude/settings.json` roda `git pull --ff-only`. Se falhar (as cópias divergiram), avise o usuário em português simples antes de mexer em qualquer arquivo.
- Ao terminar uma tarefa que gerou commits, rode `git push` na hora, sem perguntar.

## Versões
- A versão fica no `package.json` e aparece no título do release e na tag (`vX.Y.Z`).
- Monte com `node build/package-win.js dist/Amethyst` (funciona no Linux/WSL) e publique no GitHub (`ruan2311/amethyst`) como `Amethyst-win64.zip`, em um release novo para cada versão.
- Atualize o README quando o comportamento mudar.

## Como trabalhar com o usuário
- Tudo que o usuário vê vai em **português do Brasil**, inclusive as notas curtas entre ferramentas.
- Explique em linguagem simples, sem jargão.
- Confira antes de afirmar (código, README, releases); nunca chute.
- Prints para o usuário vão em `/sdcard/Download/Imagens para o claude`.

<!-- Seção movida do ~/AGENTS.md global em 10/11/2026, para não ser lida em toda sessão. -->
## Amethyst (karaokê para Windows)

- **Pasta:** `/root/amethyst`. **GitHub:** `ruan2311/amethyst`. Versão atual: **1.7.1**.
- **O que é:** karaokê em Electron com JavaScript puro (a interface não tem etapa de build):
  biblioteca de vídeos, fila, nota pelo microfone, letra dos clipes e tela na TV.
- **Lançar:** versão no `package.json` → `node build/package-win.js dist/Amethyst` → release nova
  `vX.Y.Z` com `Amethyst-win64.zip`. Coloque a novidade na tela Novidades (Configurações) e
  atualize o README quando o comportamento mudar.
- Tem instruções próprias no `CLAUDE.md` da pasta. Trabalhe de dentro de `/root/amethyst`.
