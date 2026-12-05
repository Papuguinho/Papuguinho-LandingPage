# Assets — Estúdio Papuguinho

Coloque aqui as imagens relacionadas ao Estúdio Papuguinho.

## Arquivos esperados

| Arquivo | Uso | Tamanho sugerido |
|---|---|---|
| `logo-estudio-papuguinho.webp` | Logo do Estúdio na seção da landing page | 220×80 px (~10 KB) |
| `screenshot-estudio.webp` | Preview da interface do Estúdio (opcional) | 1280×720 px (~80 KB) |

## Como ativar no componente

Depois de adicionar as imagens, abra `src/components/EstudioPapuguinho.tsx` e:

1. **Logo** — descomente a linha de import no topo do arquivo:
   ```tsx
   import estudioLogo from "@/assets/estudio/logo-estudio-papuguinho.webp";
   ```
   Depois substitua o `<div>` placeholder pelo `<img>` já pronto no comentário.

2. **Screenshot** — descomente o import:
   ```tsx
   import estudioScreenshot from "@/assets/estudio/screenshot-estudio.webp";
   ```
   Depois descomente o bloco `<img>` dentro da seção de cabeçalho.

## Formato

Prefira `.webp` para manter o tamanho de arquivo pequeno.
Se tiver `.png` ou `.jpg`, converta antes com o script existente em `scripts/optimize-media.mjs`.
