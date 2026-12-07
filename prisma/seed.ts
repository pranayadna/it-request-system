import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient, UnitStatus } from "@/app/generated/prisma/client";
import bcrypt from "bcrypt";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}

const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Starting seed...");

  // 1. Create or retrieve users
  const seedPassword = process.env.SEED_PASSWORD;

  if (!seedPassword) {
    throw new Error("SEED_PASSWORD is not defined");
  }

  const hashedPassword = await bcrypt.hash(seedPassword, 10);

  const employee = await prisma.user.upsert({
    where: { email: "alice@company.com" },
    update: {},
    create: {
      name: "Alice Employee",
      email: "alice@company.com",
      passwordHash: hashedPassword,
      role: "EMPLOYEE",
    },
  });

  const manager = await prisma.user.upsert({
    where: { email: "bob@company.com" },
    update: {},
    create: {
      name: "Bob Manager",
      email: "bob@company.com",
      passwordHash: hashedPassword,
      role: "MANAGER",
    },
  });

  const itAdmin = await prisma.user.upsert({
    where: { email: "charlie@company.com" },
    update: {},
    create: {
      name: "Charlie IT",
      email: "charlie@company.com",
      passwordHash: hashedPassword,
      role: "IT_ADMIN",
    },
  });

  // Assign the employee to the manager
  await prisma.user.update({
    where: { id: employee.id },
    data: { managerId: manager.id },
  });

  console.log("✅ Users created/verified");

  // 2. Create or retrieve inventory items
  async function seedInventoryItem(data: {
    name: string;
    category: string;
    totalStock: number;
    availableStock: number;
  }) {
    const existingItem = await prisma.inventoryItem.findFirst({
      where: { name: data.name },
    });

    if (existingItem) {
      return existingItem;
    }

    return prisma.inventoryItem.create({
      data,
    });
  }

  const laptop = await seedInventoryItem({
    name: 'MacBook Pro 16"',
    category: "Laptop",
    totalStock: 5,
    availableStock: 5,
  });

  const monitor = await seedInventoryItem({
    name: "Dell Monitor 4K",
    category: "Monitor",
    totalStock: 3,
    availableStock: 3,
  });

  const smartphone = await seedInventoryItem({
    name: "Samsung Galaxy A57",
    category: "Smartphone",
    totalStock: 7,
    availableStock: 7,
  });

  console.log("✅ Inventory items created/verified");

  // 3. Backfill missing unit records
  await prisma.$transaction(async (tx) => {
    const items = await tx.inventoryItem.findMany({
      include: {
        units: true,
      },
    });

    for (const item of items) {
      const missingUnits = item.totalStock - item.units.length;

      if (missingUnits <= 0) {
        continue;
      }

      await tx.unitItem.createMany({
        data: Array.from({ length: missingUnits }, () => ({
          unitId: item.id,
          status: UnitStatus.IN_STOCK,
        })),
      });

      console.log(`Created ${missingUnits} units for ${item.name}`);
    }
  });

  console.log("✅ Unit records created/verified");

  // 4. Summary
  console.log("🎉 Seed completed successfully!");

  console.log("Users:", {
    employee: employee.name,
    manager: manager.name,
    itAdmin: itAdmin.name,
  });

  console.log("Inventory:", {
    laptop: laptop.name,
    monitor: monitor.name,
    smartphone: smartphone.name,
  });
}

main()
  .catch((error) => {
    console.error("❌ Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
