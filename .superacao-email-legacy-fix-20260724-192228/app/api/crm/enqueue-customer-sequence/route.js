import { NextResponse } from "next/server"

import {
  cleanText,
} from "@/src/lib/d1"

export const dynamic = "force-dynamic"

function baseUrl() {
  return (
    process.env.NEXT_PUBLIC_BASE_URL ||
    "https://www.gilberto-souza.com"
  ).replace(/\/$/, "")
}

export async function POST(request) {
  try {
    const body = await request.json()

    const email = cleanText(
      body.email || "",
      255
    ).toLowerCase()

    const name = cleanText(
      body.name || "",
      180
    )

    const visitorId = cleanText(
      body.visitorId ||
        body.visitor_id ||
        "",
      120
    )

    const product = cleanText(
      body.product || "",
      180
    )

    const project = cleanText(
      body.project || "",
      80
    )

    const productType = cleanText(
      body.productType ||
        body.product_type ||
        "digital",
      30
    ).toLowerCase()

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        {
          error: "email is required",
        },
        {
          status: 400,
        }
      )
    }

    const isSuperacao =
      project === "superacao" ||
      product
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .includes("superacao")

    if (!isSuperacao) {
      const response = await fetch(
        `${baseUrl()}/api/crm/enqueue-customer-sequence-legacy`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        }
      ).catch(() => null)

      if (response?.ok) {
        return NextResponse.json({
          success: true,
          legacy: true,
        })
      }

      return NextResponse.json({
        success: true,
        skipped: true,
        reason:
          "non_superacao_customer_preserved",
      })
    }

    const sequenceResponse = await fetch(
      `${baseUrl()}/api/crm/enqueue-superacao-sequence`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          visitorId,
          name,
          email,
          type: "customer",
          productType:
            productType === "physical"
              ? "physical"
              : "digital",
          project: "superacao",
        }),
      }
    )

    const data = await sequenceResponse
      .json()
      .catch(() => ({}))

    if (!sequenceResponse.ok) {
      throw new Error(
        data.error ||
          "Unable to enqueue customer sequence"
      )
    }

    return NextResponse.json({
      success: true,
      project: "superacao",
      ...data,
    })
  } catch (error) {
    console.error(
      "Customer sequence error:",
      error
    )

    return NextResponse.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    )
  }
}
