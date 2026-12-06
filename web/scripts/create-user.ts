import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import bcrypt from 'bcryptjs';
// We'll import query inside the function to ensure process.env.DATABASE_URL is set

async function createUser() {
  const { query } = await import('../src/lib/db');
  const email = 'saif@email.com';
  const name = 'saif';
  const password = '0000';
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await query(
      'INSERT INTO public.customer (client_id, email, name, password) VALUES ($1, $2, $3, $4) ON CONFLICT (client_id) DO NOTHING',
      ['CLI-SAIF', email, name, hashedPassword]
    );
    console.log('✅ User saif created successfully!');
  } catch (error) {
    console.error('❌ Error creating user:', error);
  } finally {
    process.exit();
  }
}

createUser();
