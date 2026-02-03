import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

/**
 * Script to create the initial admin user
 * Run this once to create your admin account
 * 
 * Usage: node scripts/create-admin.js
 */

async function createAdminUser() {
    const email = 'admin@mnshenoy.com'; // Change this to your email
    const password = 'Admin@123'; // Change this to your desired password
    const name = 'M.N. Shenoy'; // Change this to your name

    try {
        // Check if admin already exists
        const existingAdmin = await prisma.adminUser.findUnique({
            where: { email },
        });

        if (existingAdmin) {
            console.log('❌ Admin user already exists with this email');
            return;
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create admin user
        const admin = await prisma.adminUser.create({
            data: {
                email,
                password: hashedPassword,
                name,
                isActive: true,
            },
        });

        console.log('✅ Admin user created successfully!');
        console.log('📧 Email:', email);
        console.log('🔑 Password:', password);
        console.log('👤 Name:', name);
        console.log('\n⚠️  Please change the password after first login!');
    } catch (error) {
        console.error('❌ Error creating admin user:', error);
    } finally {
        await prisma.$disconnect();
    }
}

createAdminUser();
