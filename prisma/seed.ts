import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/app/generated/prisma/client";
// import bcrypt from "bcrypt";

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });
async function main() {
  console.log("🌱 Starting seed...");

  // const hashedPassword = await bcrypt.hash("password123", 10);

  // // 1. Create Users
  // // Hint: For now, you can use plain text passwords like "password123"
  // // since we are just testing locally. We will learn about hashing in the Auth step.
  // const employee = await prisma.user.create({
  //   data: {
  //     name: "Alice Employee",
  //     email: "alice@company.com",
  //     passwordHash: hashedPassword,
  //     role: "EMPLOYEE", // Notice how TypeScript autocompletes your Enum!
  //   },
  // });

  // // TODO: Create a MANAGER user (e.g., 'Bob Manager', 'bob@company.com')
  // const manager = await prisma.user.create({
  //   data: {
  //     name: "Bob Manager",
  //     email: "bob@company.com",
  //     passwordHash: hashedPassword,
  //     role: "MANAGER", // Notice how TypeScript autocompletes your Enum!
  //   },
  // });

  // // TODO: Create an IT_ADMIN user (e.g., 'Charlie IT', 'charlie@company.com')
  // const itAdmin = await prisma.user.create({
  //   data: {
  //     name: "Charlie IT",
  //     email: "charlie@company.com",
  //     passwordHash: hashedPassword,
  //     role: "IT_ADMIN", // Notice how TypeScript autocompletes your Enum!
  //   },
  // });

  // 2. Update/Upsert(Update/Insert) Inventory Items
  // const laptop = await prisma.inventoryItem.upsert({
  //   where: {
  //     id: 1,
  //   },
  //   update: {},
  //   create: {
  //     name: 'MacBook Pro 16"',
  //     category: "Laptop",
  //     totalStock: 5,
  //     availableStock: 5,

  //     units: {
  //       create: {
  //         status: "IN_STOCK",
  //       },
  //     },
  //   },
  // });

  // const monitor = await prisma.inventoryItem.upsert({
  //   where: {
  //     id: 2,
  //   },
  //   update: {},
  //   create: {
  //     name: "Dell Monitor 4K",
  //     category: "Monitor",
  //     totalStock: 3,
  //     availableStock: 3,

  //     units: {
  //       create: {
  //         status: "IN_STOCK",
  //       },
  //     },
  //   },
  // });

  // const smartphone = await prisma.inventoryItem.upsert({
  //   where: {
  //     id: 6,
  //   },
  //   update: {},
  //   create: {
  //     name: 'Samsung Galaxy A57',
  //     category: "Smartphone",
  //     totalStock: 7,
  //     availableStock: 7,

  //     units: {
  //       create: {
  //         status: "IN_STOCK",
  //       },
  //     },
  //   },
  // });

  // await prisma.inventoryItem.update({
  //   where: { id: 1 },
  //   data: { totalStock: 5, availableStock: 5 },
  // });

  // await prisma.inventoryItem.update({
  //   where: { id: 2 },
  //   data: { totalStock: 3, availableStock: 3 },
  // });

  // await prisma.inventoryItem.update({
  //   where: { id: 6 },
  //   data: { totalStock: 7, availableStock: 7 },
  // });

  // const laptopUnit = await prisma.unitItem.create({
  //   data: {
  //     status: "ASSIGNED",
  //     unitId: 1,
  //     assignedId: 1,
  //   },
  // });
  
  const laptopUnit = await prisma.unitItem.update({
    where: {
      id: 91
    },
    data: {
      status: "ASSIGNED",
      unitId: 1,
      assignedId: 1,
    },
  });

  // // TODO: Create a second item (e.g., 'Dell Monitor', category: 'Peripheral', stock: 20)
  // const monitor = await prisma.inventoryItem.create({
  //   data: {
  //     name: "Dell Monitor",
  //     category: "Peripheral",
  //     totalStock: 20,
  //     availableStock: 20,
  //   },
  // });

  // //   Initial request
  // const request = await prisma.request.create({
  //   data: {
  //     status: "PENDING_MANAGER",
  //     justification: "Need a new laptop for development work",
  //     employeeId: 1,
  //     itemId: 1,
  //   },
  // });

  console.log("✅ Seed completed successfully!");
  // console.log("Users created:", employee.name, manager.name, itAdmin.name);
  // console.log("Item added:", laptop.name, monitor.name);
  // console.log("Unit item added:", laptopUnit.status);
  // console.log("Request created:", request.status);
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
