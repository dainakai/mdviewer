# Visual test document

This fixture checks **typography**, [links](https://example.com), inline code such as `npm run build`, and both application themes.

> A blockquote should remain readable and clearly separated from the page in light and dark modes.

## Wide table

| Feature | Current behavior | Expected visual result | Extra long content used to exercise wrapping |
| --- | --- | --- | --- |
| PDF | A4 output | The complete table fits inside the printable width | supercalifragilisticexpialidocious-without-a-natural-break-point |
| Theme | Light and dark | Text, borders, headers, links, and code have sufficient contrast | Tables must never rely on a horizontal scrollbar in a PDF |
| Tabs | Mouse interaction | Middle-click closes the selected tab | Ordinary left-click still activates it |

## Mathematics

Inline math: $E = mc^2$.

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$

## Mermaid

```mermaid
flowchart LR
  A[Markdown] --> B{Renderer}
  B --> C[Light theme]
  B --> D[Dark theme]
  B --> E[A4 PDF]
```

## Code block

```javascript
const report = features.map(({ name, status }) => ({ name, status, checkedAt: new Date().toISOString() }));
console.log(JSON.stringify(report, null, 2));
```

## Image

![Markdown Viewer interface](../screenshot.png)
