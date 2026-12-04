# Avalis Avaliações e Perícias (Astro 7)

Site estático. Deploy na Vercel (framework Astro, sem configuração extra).

## Comandos
    npm install
    npm run dev
    npm run build
    npm run check

## O que preencher (src/data/site.mjs)
Tudo que está como `[CONFIRMAR]` (hoje: só o e-mail). Já preenchidos: Danielle Fernandes, CREA, WhatsApp,
São Paulo/SP e Grande SP. Domínio: https://www.avalisengenharia.com.br (em site.mjs; `SITE_URL` na Vercel só sobrescreve).

## Trava de lançamento
Enquanto faltar dado: todas as páginas saem `noindex, nofollow`, o robots.txt bloqueia tudo
e o sitemap fica vazio. Quando tudo estiver preenchido, o site libera sozinho. Campos pendentes nunca entram no JSON-LD.
Cidade confirmada passa a aparecer nos títulos/H1 ("Inspeção Predial em Cidade").

## Páginas em revisão
Em src/data/servicos.mjs, `indexavel: false` = noindex e fora do sitemap. Estão assim as 5 páginas de apoio
de laudos (vizinhança, constatação, infiltração, fissuras, fachada e telhado). Troque para `true` após a cliente revisar.

## Revisar com a cliente antes de publicar
- Normas citadas: NBR 16747 (inspeção), NBR 16280 (reformas), NBR 14653 (avaliação).
- Entregáveis genéricos: relatório com fotos, ART, reinspeção opcional.
- FAQ que diz que a Avalis NÃO faz laudo para financiamento bancário (atua em avaliação particular).
- Nenhum preço, prazo, depoimento ou nota foi inserido.
