import {
  getLeadEmailHtml,
  getLeadEmailSubject
} from '@/src/lib/email/leadEmailTemplates'

export const dynamic = 'force-dynamic'

function numberBetween(value, min, max, fallback) {
  const number = Number(value)

  if (
    !Number.isInteger(number) ||
    number < min ||
    number > max
  ) {
    return fallback
  }

  return number
}

export default async function EmailPreviewPage({
  searchParams
}) {
  const params = await searchParams

  const emailNumber = numberBetween(
    params?.email,
    1,
    15,
    1
  )

  const mode =
    params?.mode === 'desktop'
      ? 'desktop'
      : 'mobile'

  const viewportWidth =
    mode === 'desktop'
      ? 680
      : 390

  const subject = getLeadEmailSubject({
    language: 'pt',
    emailNumber
  })

  const html = getLeadEmailHtml({
    language: 'pt',
    name: 'André',
    emailNumber,
    email: 'teste-preview@example.com'
  })

  return (
    <main
      style={{
        minHeight: '100vh',
        margin: 0,
        padding: '28px 16px 50px',
        background: '#e9eef2',
        fontFamily: 'Arial, sans-serif'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 1120,
          margin: '0 auto'
        }}
      >
        <header
          style={{
            marginBottom: 22,
            textAlign: 'center'
          }}
        >
          <h1
            style={{
              margin: '0 0 8px',
              color: '#10233D',
              fontFamily: 'Georgia, serif',
              fontSize: 32
            }}
          >
            Prévia responsiva dos e-mails
          </h1>

          <p
            style={{
              margin: 0,
              color: '#536579',
              fontSize: 14
            }}
          >
            Um modelo por vez, na largura real selecionada
          </p>
        </header>

        <nav
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 7,
            marginBottom: 18
          }}
        >
          {Array.from(
            { length: 15 },
            (_, index) => index + 1
          ).map((number) => (
            <a
              key={number}
              href={
                `/email-preview?email=${number}` +
                `&mode=${mode}`
              }
              style={{
                minWidth: 38,
                padding: '9px 10px',
                borderRadius: 7,
                background:
                  number === emailNumber
                    ? '#10233D'
                    : '#ffffff',
                color:
                  number === emailNumber
                    ? '#ffffff'
                    : '#10233D',
                boxShadow:
                  '0 4px 12px rgba(16,35,61,.10)',
                fontSize: 12,
                fontWeight: 700,
                textAlign: 'center',
                textDecoration: 'none'
              }}
            >
              {number}
            </a>
          ))}
        </nav>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: 10,
            marginBottom: 20
          }}
        >
          <a
            href={
              `/email-preview?email=${emailNumber}` +
              '&mode=mobile'
            }
            style={{
              padding: '11px 18px',
              borderRadius: 8,
              background:
                mode === 'mobile'
                  ? '#0F8F8A'
                  : '#ffffff',
              color:
                mode === 'mobile'
                  ? '#ffffff'
                  : '#10233D',
              fontWeight: 700,
              fontSize: 13,
              textDecoration: 'none'
            }}
          >
            Mobile — 390 px
          </a>

          <a
            href={
              `/email-preview?email=${emailNumber}` +
              '&mode=desktop'
            }
            style={{
              padding: '11px 18px',
              borderRadius: 8,
              background:
                mode === 'desktop'
                  ? '#0F8F8A'
                  : '#ffffff',
              color:
                mode === 'desktop'
                  ? '#ffffff'
                  : '#10233D',
              fontWeight: 700,
              fontSize: 13,
              textDecoration: 'none'
            }}
          >
            Desktop — 680 px
          </a>
        </div>

        <section
          style={{
            width: '100%',
            maxWidth: viewportWidth + 34,
            margin: '0 auto',
            padding: 16,
            boxSizing: 'border-box',
            background: '#ffffff',
            borderRadius: 16,
            boxShadow:
              '0 18px 50px rgba(17,35,61,.16)'
          }}
        >
          <div
            style={{
              marginBottom: 14,
              padding: '3px 2px 13px',
              borderBottom: '1px solid #dbe3e9'
            }}
          >
            <div
              style={{
                marginBottom: 5,
                color: '#5a748c',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 1,
                textTransform: 'uppercase'
              }}
            >
              E-mail {emailNumber} · {viewportWidth}px
            </div>

            <h2
              style={{
                margin: 0,
                color: '#10233D',
                fontFamily: 'Georgia, serif',
                fontSize: 21,
                lineHeight: 1.3
              }}
            >
              {subject}
            </h2>
          </div>

          <iframe
            title={`E-mail ${emailNumber}`}
            srcDoc={html}
            style={{
              display: 'block',
              width: '100%',
              height: 1600,
              margin: 0,
              border: '1px solid #dbe3e9',
              borderRadius: 8,
              background: '#ffffff'
            }}
          />
        </section>
      </div>
    </main>
  )
}
