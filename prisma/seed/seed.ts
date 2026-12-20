import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../src/generated/prisma/client";
import { seedData } from "./data";
import { removeWhitespace } from "../../src/util/remove-whitepsace";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL이 설정되지 않았습니다.");
}

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({ adapter });

async function truncateAllTable() {
  await prisma.$executeRaw`
    TRUNCATE TABLE "public"."Review", "public"."Book"
    RESTART IDENTITY
  `;
}

async function createSeedData() {
  const reviewSeedData = seedData.reduce((acc, book, idx) => {
    acc.push(...book.reviews.map((review) => ({ ...review, bookId: idx + 1 })));
    return acc;
  }, []);

  const bookSeedData = seedData.map((book) => {
    delete book.reviews;
    book["searchIndex"] = removeWhitespace([book.title, book.author, book.subTitle]);
    return book;
  });

  await prisma.book.createMany({
    data: bookSeedData,
  });

  await prisma.review.createMany({
    data: reviewSeedData,
  });
}

async function main() {
  await truncateAllTable();
  await createSeedData();
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
