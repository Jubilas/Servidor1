Esse aqui é um site que foi feito para simular um totem de uma praça que foi inovada a pedido de um projeto de faculdade.

## Depois de editar o HTML, o CSS ou os scripts

O CSS do Tailwind não roda mais no navegador: ele é gerado a partir das classes usadas nas páginas.
Sempre que mudar classes, um `.html` ou um `.js` de `assets/`, rode:

```
node tools/build.mjs
```

O script gera `assets/tw-<página>.css` (a config de cada página fica em `tailwind/<página>.config.js`) e
atualiza os `?v=` das referências. Os arquivos de `assets/` ficam 1 ano no cache do navegador, então sem
o `?v=` novo o visitante continuaria com a versão antiga. Precisa de Node 18+ e, na primeira vez, de
internet (o `npx` baixa o `tailwindcss@3.4.17`). Nada é instalado no projeto nem no servidor.

Os scripts de cada página ficam em `assets/` (`praca.js`, `agendar.js`, `dev.js`, `dev-login.js`):
a CSP não aceita mais `<script>` embutido no HTML.
