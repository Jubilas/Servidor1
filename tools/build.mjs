// Praça Conecta: gera o CSS do Tailwind de cada página e atualiza os ?v= dos arquivos de assets/ (30/11/2026, MW-28).
//
// Antes, o Tailwind rodava no navegador (398 KB no <head> de cada página). Agora o CSS sai pronto daqui.
// Rode SEMPRE depois de mudar classes, o HTML ou os .js de assets/:
//
//   node tools/build.mjs
//
// Precisa de Node 18+ e de internet na primeira vez (o npx baixa o tailwindcss@3.4.17). Não instala nada no
// projeto nem no servidor: em produção só ficam os arquivos gerados (assets/tw-*.css).
// Os arquivos de assets/ ficam 1 ano no cache do navegador, então cada referência leva ?v=<hash do conteúdo>:
// sem rodar este script depois de editar um .js ou .css, o navegador continuaria com a versão antiga.
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const paginas = ['index', 'agendar', 'dev', 'dev-login'];
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';

for (const p of paginas) {
  console.log(`CSS: tailwind/${p}.config.js -> assets/tw-${p}.css`);
  execFileSync(npx, ['-y', 'tailwindcss@3.4.17', '-c', `tailwind/${p}.config.js`, '-i', 'tailwind/base.css', '-o', `assets/tw-${p}.css`, '--minify'],
    { cwd: raiz, stdio: 'inherit', shell: process.platform === 'win32' });
}

const hash = (arq) => crypto.createHash('sha256').update(fs.readFileSync(path.join(raiz, arq))).digest('hex').slice(0, 10);
for (const p of paginas) {
  const f = path.join(raiz, `${p}.html`);
  const antes = fs.readFileSync(f, 'utf8');
  const depois = antes.replace(/(["(])\/(assets\/[A-Za-z0-9._-]+\.(?:css|js))(?:\?v=[0-9a-z]+)?(["')])/g,
    (_, a, arq, b) => `${a}/${arq}?v=${hash(arq)}${b}`);
  if (depois !== antes) fs.writeFileSync(f, depois);
  console.log(`?v= atualizados: ${p}.html`);
}
