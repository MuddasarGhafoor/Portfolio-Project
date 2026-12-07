import * as bcrypt from 'bcryptjs';

const password = 'Furqan26.';

const saltRounds = 10;
const hash = bcrypt.hashSync(password, saltRounds);

console.log('\n========================================');
console.log('✅ FRESH HASH GENERATED');
console.log('========================================');
console.log('\nPassword:', password);
console.log('\n📋 COPY THIS EXACT HASH to .env.local:');
console.log('========================================');
console.log(hash);
console.log('========================================');
console.log('\nUpdate your .env.local file with:');
console.log(`ADMIN_PASSWORD_HASH=${hash}`);
console.log('========================================\n');

// npx tsx scripts/generate-hash.ts

// node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"