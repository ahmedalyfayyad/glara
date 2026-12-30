import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { catalogue, SHARED } from "./catalogue";

const prisma = new PrismaClient();

/**
 * Brings the database in line with `catalogue.ts`. Safe to run on the live one:
 * it never deletes a product, order or account. A product that left the
 * catalogue is switched off, so old orders keep pointing at something.
 */
async function main() {
  const { specs, ...shared } = SHARED;

  await prisma.$transaction(
    async (tx) => {
      for (const [sortOrder, { finish, images, sizes, ...product }] of catalogue.entries()) {
        const data = {
          ...shared,
          ...product,
          specs: JSON.stringify(specs),
          featured: true,
          active: true,
          isNew: false,
          sortOrder,
        };
        const { id } = await tx.product.upsert({
          where: { slug: product.slug },
          create: data,
          update: data,
          select: { id: true },
        });

        await tx.productImage.deleteMany({ where: { productId: id } });
        await tx.productFinish.deleteMany({ where: { productId: id } });
        await tx.productSize.deleteMany({ where: { productId: id } });
        await tx.productImage.createMany({
          data: images.map((image, index) => ({ ...image, productId: id, sortOrder: index })),
        });
        await tx.productFinish.create({ data: { ...finish, productId: id, imageUrl: images[0].url } });
        await tx.productSize.createMany({
          data: sizes.map((size, index) => ({ ...size, productId: id, sortOrder: index })),
        });
      }

      const off = await tx.product.updateMany({
        where: { active: true, slug: { notIn: catalogue.map((product) => product.slug) } },
        data: { active: false, featured: false },
      });
      console.log(`✓ ${catalogue.length} products live, ${off.count} switched off`);
    },
    { timeout: 60_000, maxWait: 15_000 },
  );

  /*
   * The repository is public, so no working password may live in it. The admin
   * password comes from the environment; without one the seed mints a random
   * password and prints it once. An existing admin is left alone.
   */
  if (await prisma.user.findFirst({ where: { role: "ADMIN" }, select: { id: true } })) return;

  const email = process.env.SEED_ADMIN_EMAIL?.trim();
  if (!email) {
    console.log("  no admin account: set SEED_ADMIN_EMAIL to create one");
    return;
  }
  const given = process.env.SEED_ADMIN_PASSWORD?.trim();
  const password = given || randomBytes(12).toString("base64url");
  await prisma.user.create({
    data: { email, name: "GLARA", role: "ADMIN", passwordHash: await bcrypt.hash(password, 10) },
  });
  console.log(`  admin: ${email}`);
  if (!given) console.log(`  generated password (shown once): ${password}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
