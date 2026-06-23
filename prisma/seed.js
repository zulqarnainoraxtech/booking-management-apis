"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('Seeding database...');
    await prisma.transaction.deleteMany();
    await prisma.booking.deleteMany();
    await prisma.service.deleteMany();
    await prisma.user.deleteMany();
    const users = await Promise.all([
        prisma.user.create({
            data: { name: 'Alice Smith', email: 'alice@example.com' },
        }),
        prisma.user.create({
            data: { name: 'Bob Jones', email: 'bob@example.com' },
        }),
        prisma.user.create({
            data: { name: 'Charlie Brown', email: 'charlie@example.com' },
        }),
        prisma.user.create({
            data: { name: 'Diana Prince', email: 'diana@example.com' },
        }),
        prisma.user.create({
            data: { name: 'Evan Wright', email: 'evan@example.com' },
        }),
    ]);
    console.log(`Seeded ${users.length} users.`);
    const services = await Promise.all([
        prisma.service.create({
            data: {
                name: 'Haircut',
                description: 'Standard hair trimming and styling',
                price: 30.0,
                durationInMinutes: 30,
            },
        }),
        prisma.service.create({
            data: {
                name: 'Massage Therapy',
                description: 'Full body deep tissue massage',
                price: 80.0,
                durationInMinutes: 60,
            },
        }),
        prisma.service.create({
            data: {
                name: 'Manicure & Pedicure',
                description: 'Complete nail care and cleaning',
                price: 45.0,
                durationInMinutes: 45,
            },
        }),
        prisma.service.create({
            data: {
                name: 'Facial Treatment',
                description: 'Skin cleansing and hydrating facial mask',
                price: 60.0,
                durationInMinutes: 50,
            },
        }),
        prisma.service.create({
            data: {
                name: 'Dental Cleaning',
                description: 'Routine oral checkup and plaque removal',
                price: 120.0,
                durationInMinutes: 40,
            },
        }),
        prisma.service.create({
            data: {
                name: 'Personal Training Session',
                description: 'One-on-one fitness coaching',
                price: 50.0,
                durationInMinutes: 60,
            },
        }),
        prisma.service.create({
            data: {
                name: 'Yoga Class',
                description: 'Group session of relaxing yoga postures',
                price: 20.0,
                durationInMinutes: 75,
            },
        }),
        prisma.service.create({
            data: {
                name: 'Car Wash & Detailing',
                description: 'Interior and exterior premium wash',
                price: 100.0,
                durationInMinutes: 120,
            },
        }),
        prisma.service.create({
            data: {
                name: 'Consultation Call',
                description: 'Professional advice session on various topics',
                price: 75.0,
                durationInMinutes: 30,
            },
        }),
        prisma.service.create({
            data: {
                name: 'House Cleaning',
                description: 'Thorough vacuuming and dusting of rooms',
                price: 90.0,
                durationInMinutes: 120,
            },
        }),
    ]);
    console.log(`Seeded ${services.length} services.`);
    console.log('Seeding finished successfully.');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
