import { describe, expect, it } from "vitest";

import { addFollowUp } from "./follow-up";
import { createLead } from "./create-lead";
import { createQuoteRecord } from "./quote-record";

describe("createLead", () => {
  it("captures page source, locale, and contact payload", () => {
    const lead = createLead({
      sourceType: "product_inquiry",
      sourcePage: "/products/widget-a",
      locale: "en",
      payload: { name: "Anna", email: "anna@example.com" }
    });

    expect(lead.status).toBe("new");
    expect(lead.sourceType).toBe("product_inquiry");
    expect(lead.sourcePage).toBe("/products/widget-a");
    expect(lead.locale).toBe("en");
    expect(lead.payload).toEqual({
      name: "Anna",
      email: "anna@example.com"
    });
  });
});

describe("addFollowUp", () => {
  it("creates a follow-up entry with an optional next action timestamp", () => {
    const followUp = addFollowUp("Sent brochure", "2026-04-21T09:00:00.000Z");

    expect(followUp.note).toBe("Sent brochure");
    expect(followUp.nextActionAt).toBe("2026-04-21T09:00:00.000Z");
  });
});

describe("createQuoteRecord", () => {
  it("creates a draft quote record", () => {
    const quote = createQuoteRecord("USD", 1200);

    expect(quote).toEqual({
      currency: "USD",
      amount: 1200,
      status: "draft"
    });
  });
});
