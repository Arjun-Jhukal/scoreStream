import bcrypt from "bcryptjs";
import { prisma } from "./config/config";

async function main() {
    console.log("🌱 Seeding database...");
    // console.log("🌱 deleting user database...");

    // await prisma.user.deleteMany({
    //     where: {
    //         isSystem: false
    //     }
    // });
    // console.log("🌱 user Deletion completed...");


    const roles = ["super_admin", "admin", "supervisor", "user"];

    for (const name of roles) {
        await prisma.role.upsert({
            where: { name },
            update: {},
            create: { name }
        });
    }

    console.log("✔ Roles seeded");


    const hashed = await bcrypt.hash("super admin", 10);

    const superAdminRole = await prisma.role.findUnique({
        where: { name: "super_admin" }
    });

    if (!superAdminRole) {
        throw new Error("Super Admin role missing");
    }

    await prisma.user.upsert({
        where: { email: "admin@gmail.com" },
        update: {},
        create: {
            email: "admin@gmail.com",
            name: "Super Admin",
            password: hashed,
            roleId: superAdminRole.id,
            phone: "9848413085",
            isSystem: true
        }
    });

    console.log("✔ Default super admin user created");
}

main()
    .then(() => {
        console.log("🎉 Seeding complete!");
        prisma.$disconnect();
    })
    .catch(error => {
        console.error("❌ Seeding error:", error);
        prisma.$disconnect();
        process.exit(1);
    });
