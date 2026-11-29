import fs from "node:fs/promises"
import path from "node:path"
import { pathToFileURL } from "node:url"

const projectRoot =
  process.cwd()

const outputDirectory =
  process.env.SUPERACAO_PREVIEW_DIR ||
  "/tmp/superacao-email-previews"

const sourceTemplatePath =
  path.join(
    projectRoot,
    "src/lib/email/superacaoMarketingTemplates.js"
  )

const temporaryModulePath =
  "/tmp/superacaoMarketingTemplates-preview.mjs"

const sourceCode =
  await fs.readFile(
    sourceTemplatePath,
    "utf8"
  )

await fs.writeFile(
  temporaryModulePath,
  sourceCode,
  "utf8"
)

const templateModule =
  await import(
    pathToFileURL(
      temporaryModulePath
    ).href +
      `?v=${Date.now()}`
  )

const {
  getSuperacaoEmailHtml,
  getSuperacaoEmailSubject,
} = templateModule

if (
  typeof getSuperacaoEmailHtml !==
    "function" ||
  typeof getSuperacaoEmailSubject !==
    "function"
) {
  throw new Error(
    "Funções de Superação não exportadas corretamente."
  )
}

const sequences = [
  {
    group:
      "Nutrição",
    code:
      "superacao_lead_pt",
    count:
      15,
    productType:
      "general",
    prefix:
      "lead",
  },
  {
    group:
      "Abandono — livro físico",
    code:
      "superacao_checkout_physical_pt",
    count:
      8,
    productType:
      "physical",
    prefix:
      "checkout-fisico",
  },
  {
    group:
      "Abandono — eBook",
    code:
      "superacao_checkout_digital_pt",
    count:
      8,
    productType:
      "digital",
    prefix:
      "checkout-ebook",
  },
  {
    group:
      "Pós-compra — eBook",
    code:
      "superacao_customer_digital_pt",
    count:
      3,
    productType:
      "digital",
    prefix:
      "cliente-ebook",
  },
]

await fs.rm(
  outputDirectory,
  {
    recursive: true,
    force: true,
  }
)

await fs.mkdir(
  outputDirectory,
  {
    recursive: true,
  }
)

const cards = []

let globalNumber = 0

for (const sequence of sequences) {
  for (
    let emailNumber = 1;
    emailNumber <= sequence.count;
    emailNumber += 1
  ) {
    globalNumber += 1

    const subject =
      getSuperacaoEmailSubject({
        sequenceCode:
          sequence.code,
        emailNumber,
      })

    const html =
      getSuperacaoEmailHtml({
        sequenceCode:
          sequence.code,
        emailNumber,
        name:
          "Andrea",
        email:
          "preview-superacao@example.com",
        productType:
          sequence.productType,
      })

    const filename =
      `${String(globalNumber).padStart(2, "0")}-` +
      `${sequence.prefix}-` +
      `${String(emailNumber).padStart(2, "0")}.html`

    await fs.writeFile(
      path.join(
        outputDirectory,
        filename
      ),
      html,
      "utf8"
    )

    cards.push({
      filename,
      group:
        sequence.group,
      emailNumber,
      subject,
    })

    console.log(
      `OK: ${filename}`
    )
  }
}

const escapeHtml = (value) =>
  String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")

const cardsHtml =
  cards
    .map(
      (card) => `
        <a
          class="card"
          href="./${escapeHtml(card.filename)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="sequence">
            ${escapeHtml(card.group)}
          </span>

          <strong>
            ${card.emailNumber}.
            ${escapeHtml(card.subject)}
          </strong>

          <small>
            Abrir preview
          </small>
        </a>
      `
    )
    .join("")

const indexHtml = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">

    <meta
      name="viewport"
      content="width=device-width,initial-scale=1"
    >

    <title>
      Previews — Superação
    </title>

    <style>
      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        background: #F5E9D8;
        color: #18130E;
        font-family: Arial, sans-serif;
      }

      header {
        padding: 56px 24px;
        background: #090806;
        color: #FFF6E7;
        text-align: center;
      }

      header span {
        color: #D4A574;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 3px;
        text-transform: uppercase;
      }

      header h1 {
        margin: 14px 0 8px;
        font-family: Georgia, serif;
        font-size: clamp(36px, 7vw, 68px);
        font-weight: 400;
      }

      header p {
        margin: 0;
        color: #B9AA98;
        line-height: 1.6;
      }

      main {
        width: min(
          1120px,
          calc(100% - 32px)
        );
        margin: 38px auto 70px;
        display: grid;
        grid-template-columns:
          repeat(
            auto-fit,
            minmax(280px, 1fr)
          );
        gap: 16px;
      }

      .card {
        min-height: 180px;
        padding: 24px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        background: #FFF6E7;
        border: 1px solid #E3CDAE;
        border-radius: 18px;
        color: #18130E;
        text-decoration: none;
        box-shadow:
          0 14px 35px
          rgba(33, 21, 10, 0.08);
        transition:
          transform 0.2s ease,
          box-shadow 0.2s ease;
      }

      .card:hover {
        transform:
          translateY(-3px);
        box-shadow:
          0 18px 45px
          rgba(33, 21, 10, 0.13);
      }

      .sequence {
        color: #9B6942;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 1.5px;
        text-transform: uppercase;
      }

      .card strong {
        font-family: Georgia, serif;
        font-size: 22px;
        font-weight: 400;
        line-height: 1.35;
      }

      .card small {
        margin-top: auto;
        color: #817465;
      }
    </style>
  </head>

  <body>
    <header>
      <span>
        Revisão visual
      </span>

      <h1>
        Superação
      </h1>

      <p>
        26 textos únicos<br>
        34 combinações de formato e layout
      </p>
    </header>

    <main>
      ${cardsHtml}
    </main>
  </body>
</html>`

await fs.writeFile(
  path.join(
    outputDirectory,
    "index.html"
  ),
  indexHtml,
  "utf8"
)

console.log("")
console.log(
  `Previews criados: ${cards.length}`
)

console.log(
  `Índice: ${path.join(
    outputDirectory,
    "index.html"
  )}`
)
