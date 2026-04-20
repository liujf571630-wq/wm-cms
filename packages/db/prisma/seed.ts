import { prisma } from "../src/client";

async function main() {
  await prisma.template.upsert({
    where: { key: "b2b-classic" },
    update: {},
    create: {
      key: "b2b-classic",
      name: "B2B Classic",
      version: "1.0.0",
      siteTypes: ["b2b_brand"],
      manifest: {
        routes: ["/", "/products", "/contact"],
        description: "Bootstrap B2B brand template for local development"
      }
    }
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
