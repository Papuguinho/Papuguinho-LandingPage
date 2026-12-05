# Logos das emissoras/mídias

Coloque aqui os arquivos SVG (ou PNG) de cada veículo de comunicação que cobriu o Papuguinho.

Depois edite `src/data/mediaData.ts` para registrar cada logo:

```ts
{
  name: "Nome da Emissora",
  image: emissora,          // import do arquivo que você colocou aqui
  url: "https://...",       // link opcional para a matéria
  filterColor: "#22c55e",   // cor aplicada no hover (hex, rgb ou hsl)
}
```

## Dica: converter SVG para usar `currentColor`

Se quiser que a logo mude de cor junto com o CSS filter, verifique
se o SVG usa `fill="currentColor"` (ou remova o `fill` fixo nele).
O componente aplica um CSS `filter` no hover, então qualquer formato funciona.
