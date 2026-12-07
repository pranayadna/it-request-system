import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/app/generated/prisma/client";
import { UnitStatus } from "@/app/generated/prisma/client";
import bcrypt from "bcrypt";

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Starting seed...");

  const hashedPassword = await bcrypt.hash("password123", 10);

  // 1. Create Users
  const employee = await prisma.user.create({
    data: {
      name: "Alice Employee",
      email: "alice@company.com",
      passwordHash: hashedPassword,
      role: "EMPLOYEE",
    },
  });

  const manager = await prisma.user.create({
    data: {
      name: "Bob Manager",
      email: "bob@company.com",
      passwordHash: hashedPassword,
      role: "MANAGER",
    },
  });

  const itAdmin = await prisma.user.create({
    data: {
      name: "Charlie IT",
      email: "charlie@company.com",
      passwordHash: hashedPassword,
      role: "IT_ADMIN",
    },
  });

  console.log("✅ Users created");

  // 2. Upsert Inventory Items
  const laptop = await prisma.inventoryItem.upsert({
    where: {
      id: 1,
    },
    update: {},
    create: {
      name: 'MacBook Pro 16"',
      category: "Laptop",
      totalStock: 5,
      availableStock: 5,
    },
  });

  const monitor = await prisma.inventoryItem.upsert({
    where: {
      id: 2,
    },
    update: {},
    create: {
      name: "Dell Monitor 4K",
      category: "Monitor",
      totalStock: 3,
      availableStock: 3,
    },
  });

  const smartphone = await prisma.inventoryItem.upsert({
    where: {
      id: 6,
    },
    update: {},
    create: {
      name: "Samsung Galaxy A57",
      category: "Smartphone",
      totalStock: 7,
      availableStock: 7,
    },
  });

  console.log("✅ Inventory items created/verified");

  // 3. Backfill Missing Unit Items
  await prisma.$transaction(async (tx) => {
    const items = await tx.inventoryItem.findMany({
      include: {
        units: true,
      },
    });

    for (const item of items) {
      const missingUnits = item.totalStock - item.units.length;

      if (missingUnits <= 0) continue;

      await tx.unitItem.createMany({
        data: Array.from({ length: missingUnits }, () => ({
          unitId: item.id,
          status: UnitStatus.IN_STOCK,
        })),
      });

      console.log(`Created ${missingUnits} units for ${item.name}`);
    }
  });

  console.log("✅ Seed completed successfully!");
  console.log("Users created:", employee.name, manager.name, itAdmin.name);
  console.log("Items added:", laptop.name, monitor.name, smartphone.name);
}

main()
  .then(async () => {
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
