import readline from 'readline/promises';
import { stdin as input, stdout as output } from 'process';
import { hashPassword } from '../src/lib/security';
import { AdministratorRepository, AuditLogRepository } from '../src/lib/database/repositories';

// Simple command line argument parser
function parseArgs(): Record<string, string | boolean> {
  const args: Record<string, string | boolean> = {};
  const rawArgs = process.argv.slice(2);
  for (let i = 0; i < rawArgs.length; i++) {
    const arg = rawArgs[i];
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const nextArg = rawArgs[i + 1];
      if (nextArg && !nextArg.startsWith('--')) {
        args[key] = nextArg;
        i++;
      } else {
        args[key] = true;
      }
    }
  }
  return args;
}

function validatePasswordStrength(password: string): { valid: boolean; reason?: string } {
  if (password.length < 12) {
    return { valid: false, reason: 'Password must be at least 12 characters long.' };
  }
  if (!/[A-Z]/.test(password)) {
    return { valid: false, reason: 'Password must contain at least one uppercase letter.' };
  }
  if (!/[a-z]/.test(password)) {
    return { valid: false, reason: 'Password must contain at least one lowercase letter.' };
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, reason: 'Password must contain at least one number.' };
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return { valid: false, reason: 'Password must contain at least one special character.' };
  }
  return { valid: true };
}

async function main() {
  console.log('\n======================================================');
  console.log('  THE DIVINE HERITAGE — SUPER ADMINISTRATOR PROVISIONING');
  console.log('======================================================\n');

  const args = parseArgs();
  let name = (args.name as string) || '';
  let email = (args.email as string) || '';
  let password = (args.password as string) || '';
  const force = Boolean(args.force);

  // Check if a Super Administrator already exists
  const existingAdmins = await AdministratorRepository.listAll();
  const existingSuperAdmin = existingAdmins.find((a) => a.role === 'SUPER_ADMIN');

  if (existingSuperAdmin && !force) {
    console.error(' [PROVISIONING BLOCKED]');
    console.error(` A Super Administrator (${existingSuperAdmin.email}) is already provisioned.`);
    console.error(' To manage administrators, sign in to the administrative portal at /admin/login.');
    console.error(' If you genuinely need to provision an additional Super Administrator, append --force.\n');
    process.exit(1);
  }

  // Interactive prompts if arguments are missing
  if (!name || !email || !password) {
    const rl = readline.createInterface({ input, output });

    if (!name) {
      name = await rl.question('Enter Full Name of Super Administrator: ');
    }
    if (!email) {
      email = await rl.question('Enter Administrator Email Address: ');
    }
    if (!password) {
      password = await rl.question('Enter Secure Access Password (min 12 chars, mixed case, symbols): ');
    }

    rl.close();
  }

  name = name.trim();
  email = email.toLowerCase().trim();

  if (!name || !email || !password) {
    console.error('\n Error: Full Name, Email, and Password are all required.');
    process.exit(1);
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    console.error(`\n Error: "${email}" is not a valid email address.`);
    process.exit(1);
  }

  // Validate password strength
  const strengthCheck = validatePasswordStrength(password);
  if (!strengthCheck.valid) {
    console.error(`\n Error: ${strengthCheck.reason}`);
    process.exit(1);
  }

  console.log('\nHashing credentials with Argon2id...');
  const passwordHash = await hashPassword(password);

  console.log('Registering Super Administrator in database...');
  try {
    const admin = await AdministratorRepository.create({
      fullName: name,
      email,
      passwordHash,
      role: 'SUPER_ADMIN',
      status: 'ACTIVE',
    });

    await AuditLogRepository.createLog({
      administratorId: admin.id,
      action: 'ADMIN_PROVISIONED_VIA_CLI',
      resource: 'administrators',
      resourceId: admin.id,
      metadata: { role: 'SUPER_ADMIN', email },
    });

    console.log('\n------------------------------------------------------');
    console.log(' [SUCCESS] Super Administrator provisioned successfully:');
    console.log(`  - ID:        ${admin.id}`);
    console.log(`  - Name:      ${admin.fullName}`);
    console.log(`  - Email:     ${admin.email}`);
    console.log(`  - Role:      ${admin.role}`);
    console.log(`  - Status:    ${admin.status}`);
    console.log('------------------------------------------------------');
    console.log('\nYou may now access the administrative portal at:');
    console.log('  -> /admin/login\n');
  } catch (error) {
    console.error('\n Provisioning failed:', error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

// Execute provisioning CLI
main().catch((err) => {
  console.error('Fatal CLI Error:', err);
  process.exit(1);
});

