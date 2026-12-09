// Dados estruturados (schema.org) das páginas do livro. Fatos conferidos com o miolo do livro e as páginas.
import { FAQ_EN, BOOK_EN } from './enBookData'

export const SITE = "https://www.gilberto-souza.com"
export const chaptersEn = [
  "The Impact",
  "The False Beliefs of a Hero",
  "The Cycle of Post-Abandonment Depression",
  "Rebuilding Your Identity",
  "Dealing with Anger and the Desire for Revenge",
  "In the Desert, New Purposes Are Born",
  "The Healing That Turns Pain into Strength",
  "Rise Up",
  "God Has Not Lost Control",
  "The Hope That Renews",
  "The Cell Is Open and the Podium Is Empty"
]
export const faqEn = FAQ_EN

const EN_REGIONS = ["US", "CA", "GB", "AU", "NZ"]

const EN_MERCHANT_RETURN_POLICY = {
  "@type": "MerchantReturnPolicy",
  "applicableCountry": EN_REGIONS,
  "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
  "merchantReturnDays": 30,
  "returnMethod": "https://schema.org/ReturnByMail",
  "returnFees": "https://schema.org/FreeReturn",
  "description": "30-day no-questions-asked full money-back guarantee on the digital eBook and audiobook bundle."
}

export const jsonLdEn = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.gilberto-souza.com/#gilberto",
      "name": "Gilberto de Souza",
      "url": "https://www.gilberto-souza.com/en#author",
      "image": "https://www.gilberto-souza.com/images/en/gilberto-author.webp",
      "jobTitle": "Author & Entrepreneur",
      "description": "Gilberto de Souza was born in Brazil and has lived in the United States for 23 years, where he founded his own construction company. After experiencing deep personal betrayal, he wrote How to Overcome the Pain of Being Replaced by Someone Else to help betrayed men rebuild with clarity and Christian faith.",
      "nationality": "Brazilian",
      "homeLocation": {
        "@type": "Country",
        "name": "United States"
      },
      "knowsLanguage": ["en", "pt-BR", "es"],
      "knowsAbout": [
        "infidelity recovery for men",
        "healing after betrayal",
        "Christian faith after divorce",
        "rebuilding masculine identity"
      ],
      "sameAs": [
        "https://www.instagram.com/gilberto.rebuild/",
        "https://www.amazon.com/author/gilbertosouza",
        "https://www.goodreads.com/author/show/28715395.Gilberto_Souza"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.gilberto-souza.com/#site",
      "url": "https://www.gilberto-souza.com",
      "name": "Gilberto de Souza",
      "inLanguage": ["en", "en-US", "en-CA", "en-GB", "en-AU", "en-NZ", "pt-BR", "es"]
    },
    {
      "@type": "Book",
      "@id": "https://www.gilberto-souza.com/en#book",
      "name": BOOK_EN.title,
      "alternateName": BOOK_EN.subtitle,
      "author": {
        "@id": "https://www.gilberto-souza.com/#gilberto"
      },
      "publisher": {
        "@id": "https://www.gilberto-souza.com/#gilberto"
      },
      "inLanguage": "en",
      "url": "https://www.gilberto-souza.com/en",
      "image": [
        "https://www.gilberto-souza.com/images/en/book-studio.webp",
        "https://www.gilberto-souza.com/books/en/book-front.png"
      ],
      "description": "A faith-based recovery manual for men healing from betrayal, infidelity, divorce, and being replaced. Eleven chapters with Scripture, prayer, and Let's Reflect exercises, available as an instant PDF eBook + complete word-for-word MP3 audiobook worldwide (US, Canada, UK, Australia, New Zealand) and in paperback on Amazon and Barnes & Noble.",
      "genre": [
        "Christian Living",
        "Self-Help",
        "Men's Recovery",
        "Relationships"
      ],
      "audience": {
        "@type": "PeopleAudience",
        "suggestedGender": "male",
        "geographicArea": EN_REGIONS.map((code) => ({ "@type": "Country", "name": code }))
      },
      "about": [
        "betrayal recovery for men",
        "infidelity recovery",
        "wife left for another man",
        "divorce recovery",
        "men's mental and emotional resilience",
        "Christian faith"
      ],
      "hasPart": chaptersEn.map((name, idx) => ({
        "@type": "Chapter",
        "position": idx + 1,
        "name": `Chapter ${idx + 1}: ${name}`,
        "inLanguage": "en"
      })),
      "workExample": [
        {
          "@type": "Book",
          "name": `${BOOK_EN.title} (Paperback)`,
          "bookFormat": "https://schema.org/Paperback",
          "inLanguage": "en",
          "isbn": BOOK_EN.isbnRaw,
          "url": BOOK_EN.amazonUrl,
          "sameAs": [BOOK_EN.barnesUrl]
        },
        {
          "@type": "Book",
          "name": `${BOOK_EN.title} (PDF eBook + Full MP3 Audiobook Bundle)`,
          "bookFormat": "https://schema.org/EBook",
          "inLanguage": "en",
          "url": "https://www.gilberto-souza.com/en",
          "offers": {
            "@type": "Offer",
            "price": BOOK_EN.priceUsd,
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "url": "https://www.gilberto-souza.com/checkout-digital?lang=en",
            "eligibleRegion": EN_REGIONS,
            "areaServed": EN_REGIONS,
            "hasMerchantReturnPolicy": EN_MERCHANT_RETURN_POLICY,
            "description": "Instant digital download: complete PDF eBook plus complete word-for-word MP3 audiobook. One-time payment, 30-day money-back guarantee. Delivered worldwide including US, Canada, UK, Australia, and New Zealand."
          }
        },
        {
          "@type": "Audiobook",
          "name": `${BOOK_EN.title} (Full MP3 Audiobook)`,
          "bookFormat": "https://schema.org/AudiobookFormat",
          "inLanguage": "en",
          "abridged": false,
          "url": "https://www.gilberto-souza.com/en",
          "associatedMedia": {
            "@type": "AudioObject",
            "name": "Chapter 1 Audiobook Sample — How to Overcome the Pain of Being Replaced by Someone Else",
            "contentUrl": "https://www.gilberto-souza.com/api/audiobook-sample?lang=en",
            "encodingFormat": "audio/wav",
            "duration": "PT50S",
            "inLanguage": "en"
          },
          "offers": {
            "@type": "Offer",
            "price": BOOK_EN.priceUsd,
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock",
            "url": "https://www.gilberto-souza.com/checkout-digital?lang=en",
            "eligibleRegion": EN_REGIONS,
            "hasMerchantReturnPolicy": EN_MERCHANT_RETURN_POLICY,
            "description": "Included with the complete PDF eBook in the $24.99 USD digital bundle."
          }
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.gilberto-souza.com/en#faq",
      "inLanguage": "en",
      "mainEntity": FAQ_EN.map((item) => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.a
        }
      }))
    },
    {
      "@type": "ItemList",
      "@id": "https://www.gilberto-souza.com/en#guides",
      "name": "Free Recovery Guides for Men After Betrayal",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "How to Get Over Being Cheated On", "url": "https://www.gilberto-souza.com/en/guides/how-to-get-over-being-cheated-on" },
        { "@type": "ListItem", "position": 2, "name": "My Wife Left Me for Another Man: What to Do Now", "url": "https://www.gilberto-souza.com/en/guides/wife-left-me-for-another-man" },
        { "@type": "ListItem", "position": 3, "name": "How to Stop Thinking About the Affair", "url": "https://www.gilberto-souza.com/en/guides/how-to-stop-thinking-about-the-affair" },
        { "@type": "ListItem", "position": 4, "name": "Anger After Betrayal", "url": "https://www.gilberto-souza.com/en/guides/anger-after-betrayal" },
        { "@type": "ListItem", "position": 5, "name": "Bible Verses for Betrayal", "url": "https://www.gilberto-souza.com/en/guides/bible-verses-for-betrayal" }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Gilberto de Souza", "item": "https://www.gilberto-souza.com" },
        { "@type": "ListItem", "position": 2, "name": "English Edition", "item": "https://www.gilberto-souza.com/en" }
      ]
    },
    {
      "@type": "WebPage",
      "@id": "https://www.gilberto-souza.com/en",
      "url": "https://www.gilberto-souza.com/en",
      "inLanguage": "en",
      "name": "How to Overcome the Pain of Being Replaced by Someone Else | Gilberto de Souza",
      "dateModified": BOOK_EN.updatedDate,
      "isPartOf": { "@id": "https://www.gilberto-souza.com/#site" },
      "about": { "@id": "https://www.gilberto-souza.com/en#book" },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": ["#hero-headline", "#geo-summary", "#chapters-overview"]
      }
    }
  ]
}
export const jsonLdPt = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.gilberto-souza.com/#gilberto",
      "name": "Gilberto de Souza",
      "url": "https://www.gilberto-souza.com/sobre",
      "image": "https://www.gilberto-souza.com/book-assets/gilberto-ingles.png",
      "jobTitle": "Author",
      "nationality": "Brazilian",
      "homeLocation": {
        "@type": "Country",
        "name": "United States"
      },
      "sameAs": [
        "https://www.instagram.com/gilberto.rebuild/",
        "https://www.amazon.com/author/gilbertosouza",
        "https://www.goodreads.com/author/show/28715395.Gilberto_Souza"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://www.gilberto-souza.com/#site",
      "url": "https://www.gilberto-souza.com",
      "name": "Gilberto de Souza",
      "inLanguage": [
        "pt-BR",
        "en",
        "es"
      ]
    },
    {
      "@type": "Book",
      "@id": "https://www.gilberto-souza.com/#livro",
      "name": "Como Vencer a Dor de Ser Trocado Por Outro",
      "author": {
        "@id": "https://www.gilberto-souza.com/#gilberto"
      },
      "inLanguage": "pt-BR",
      "url": "https://www.gilberto-souza.com",
      "image": "https://www.gilberto-souza.com/books/pt/book-front.jpg",
      "isbn": "9786584622050",
      "description": "Livro de fé cristã para homens que foram traídos ou trocados por outro. Uma história real de traição e reconstrução, com passagens bíblicas, orações e exercícios de reflexão.",
      "genre": [
        "Vida cristã",
        "Autoajuda",
        "Relacionamentos"
      ],
      "about": [
        "traição",
        "superação",
        "divórcio",
        "fé cristã",
        "saúde emocional do homem"
      ],
      "workExample": [
        {
          "@type": "Book",
          "bookFormat": "https://schema.org/Paperback",
          "inLanguage": "pt-BR",
          "isbn": "9786584622050",
          "url": "https://www.gilberto-souza.com/#comprar",
          "offers": {
            "@type": "Offer",
            "price": "119.00",
            "priceCurrency": "BRL",
            "availability": "https://schema.org/InStock",
            "url": "https://www.gilberto-souza.com/#comprar",
            "description": "Livro físico enviado pelos Correios (frete à parte)"
          },
          "sameAs": [
            "https://www.amazon.com/dp/B0H2LM4TXH"
          ]
        },
        {
          "@type": "Book",
          "bookFormat": "https://schema.org/EBook",
          "inLanguage": "pt-BR",
          "url": "https://www.gilberto-souza.com",
          "offers": {
            "@type": "Offer",
            "price": "97.00",
            "priceCurrency": "BRL",
            "availability": "https://schema.org/InStock",
            "url": "https://www.gilberto-souza.com/checkout-digital?lang=pt",
            "description": "eBook PDF + audiobook, acesso imediato"
          }
        }
      ]
    },
    {
      "@type": "FAQPage",
      "inLanguage": "pt-BR",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Como funciona o envio?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "O livro é embalado com cuidado e postado pelos Correios. Você recebe o código de rastreamento por email assim que for postado."
          }
        },
        {
          "@type": "Question",
          "name": "Qual o prazo de entrega?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "PAC: 5 a 15 dias úteis dependendo da sua região. SEDEX: 1 a 7 dias úteis."
          }
        },
        {
          "@type": "Question",
          "name": "Posso devolver o livro?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim. Você tem 7 dias corridos após o recebimento para solicitar devolução, conforme o Código de Defesa do Consumidor."
          }
        },
        {
          "@type": "Question",
          "name": "Como acompanho meu pedido?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Enviamos o código de rastreamento por email logo após a postagem. Acompanhe em rastreamento.correios.com.br."
          }
        },
        {
          "@type": "Question",
          "name": "O livro está disponível em versão digital?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim! Disponível como eBook + Audiobook em Português (R$ 97), English e Español ($24.99 USD). Acesso imediato após o pagamento."
          }
        }
      ]
    }
  ]
}

// /o-livro: o livro em português + trilha de navegação
export const jsonLdOLivro = {
  "@context": "https://schema.org",
  "@graph": [
    jsonLdPt["@graph"].find((n) => n["@type"] === "Book"),
    jsonLdPt["@graph"].find((n) => n["@type"] === "Person"),
    { "@type": "BreadcrumbList", "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Início", "item": SITE },
      { "@type": "ListItem", "position": 2, "name": "O Livro", "item": SITE + "/o-livro" },
    ] },
  ],
}

// /sobre: página de perfil do autor
export const jsonLdSobre = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": SITE + "/sobre#page",
      "url": SITE + "/sobre",
      "inLanguage": "pt-BR",
      "name": "Sobre Gilberto de Souza",
      "mainEntity": { "@id": SITE + "/#gilberto" },
    },
    {
      ...jsonLdPt["@graph"].find((n) => n["@type"] === "Person"),
      "description": "Gilberto de Souza nasceu no Brasil e vive há 23 anos nos Estados Unidos, onde fundou uma empresa de construção de casas. Escreveu Como Vencer a Dor de Ser Trocado Por Outro depois de passar pela traição.",
      "knowsLanguage": ["pt-BR", "en", "es"],
      "subjectOf": [{ "@id": SITE + "/#livro" }, { "@id": SITE + "/en#book" }],
    },
    { "@type": "BreadcrumbList", "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Início", "item": SITE },
      { "@type": "ListItem", "position": 2, "name": "Sobre", "item": SITE + "/sobre" },
    ] },
  ],
}
