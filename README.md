# Sito di Ruolatori Solitari

Sorgenti del sito, fatto con [Quarto](https://quarto.org). Quando una modifica
arriva in `main`, GitHub compila il sito e lo pubblica dal ramo `gh-pages`.

| Che cosa vuoi cambiare | Dove |
| --- | --- |
| Pagina iniziale | `index.qmd` |
| Catalogo generale dei titoli | `catalogo.yml` (una riga per titolo, con collana e repository) |
| Risorse | `risorse/index.md` (italiano), `risorse/inglese.md` |
| Guida e contatti | `comincia.md`, `partecipa.md` |
| Articoli | `articoli/` |
| Elenco degli episodi del podcast | `podcast.md` |
| Colori e font | `assets/custom.scss`, `assets/scuro.scss` |

## Aggiungere un articolo

1. Crea la cartella `articoli/AAAA-MM-GG-titolo-breve/`.
2. Dentro, crea `index.md` con questa intestazione:

   ```yaml
   ---
   title: "Titolo"
   description: "Una frase che riassume l'articolo."
   author: "Il tuo nome"
   date: 2027-01-15
   categories: [Resoconti]
   ---
   ```

3. Scrivi il testo sotto l'intestazione. Metti le immagini nella stessa cartella.
4. Apri una pull request.

Con `draft: true` nell'intestazione l'articolo non compare sul sito.

## Vedere il sito sul proprio computer

Installa Quarto 1.6 e lancia `quarto preview`.
