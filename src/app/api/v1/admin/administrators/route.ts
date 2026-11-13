import { NextRequest, NextResponse } from 'next/server';
import { getCurrentAdminUser } from '@/features/authentication/session';
import { hasPermission } from '@/features/authentication/permissions';
import { AdministratorRepository, AuditLogRepository } from '@/lib/database/repositories';
import { hashPassword } from '@/lib/security';

export async function GET() {
  const currentUser = await getCurrentAdminUser();
  if (!currentUser) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!hasPermission(currentUser.role, 'administrators:read')) {
    return NextResponse.json(
      { error: 'Forbidden. Super Administrator privileges required.' },
      { status: 403 }
    );
  }

  const allAdmins = await AdministratorRepository.listAll();
  const sanitized = allAdmins.map((admin) => ({
    id: admin.id,
    fullName: admin.fullName,
    email: admin.email,
    role: admin.role,
    status: admin.status,
    lastLoginAt: admin.lastLoginAt,
    createdAt: admin.createdAt,
  }));

  return NextResponse.json({ administrators: sanitized });
}

export async function POST(request: NextRequest) {
  const currentUser = await getCurrentAdminUser();
  if (!currentUser) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!hasPermission(currentUser.role, 'administrators:create')) {
    return NextResponse.json(
      { error: 'Forbidden. Super Administrator privileges required.' },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const { fullName, email, password, role } = body;

    if (!fullName || !email || !password || !role) {
      return NextResponse.json(
        { error: 'Full name, email, password, and role are required.' },
        { status: 400 }
      );
    }

    if (password.length < 10) {
      return NextResponse.json(
        { error: 'Password must be at least 10 characters long.' },
        { status: 400 }
      );
    }

    const passwordHash = await hashPassword(password);
    const created = await AdministratorRepository.create({
      fullName,
      email,
      passwordHash,
      role,
      status: 'ACTIVE',
    });

    await AuditLogRepository.createLog({
      administratorId: currentUser.id,
      action: 'ADMIN_CREATED',
      resource: 'administrators',
      resourceId: created.id,
      metadata: { role, email: created.email },
    });

    return NextResponse.json({
      success: true,
      administrator: {
        id: created.id,
        fullName: created.fullName,
        email: created.email,
        role: created.role,
        status: created.status,
      },
    });
  } catch (error) {
    console.error('[Create Admin API Error]:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Internal error' },
      { status: 400 }
    );
  }
}

export async function PUT(request: NextRequest) {
  const currentUser = await getCurrentAdminUser();
  if (!currentUser) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!hasPermission(currentUser.role, 'administrators:update')) {
    return NextResponse.json(
      { error: 'Forbidden. Super Administrator privileges required.' },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const { id, status, role } = body;

    if (!id) {
      return NextResponse.json({ error: 'Administrator ID is required.' }, { status: 400 });
    }

    const target = await AdministratorRepository.findById(id);
    if (!target) {
      return NextResponse.json({ error: 'Administrator not found.' }, { status: 404 });
    }

    // Prevent modifying the primary super admin
    if (target.id === currentUser.id && status === 'SUSPENDED') {
      return NextResponse.json({ error: 'You cannot suspend your own active administrator account.' }, { status: 400 });
    }

    if (status) target.status = status;
    if (role) target.role = role;
    target.updatedAt = new Date();

    await AuditLogRepository.createLog({
      administratorId: currentUser.id,
      action: 'ADMIN_UPDATED',
      resource: 'administrators',
      resourceId: target.id,
      metadata: { status, role, email: target.email },
    });

    return NextResponse.json({ success: true, administrator: target });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const currentUser = await getCurrentAdminUser();
  if (!currentUser) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!hasPermission(currentUser.role, 'administrators:delete')) {
    return NextResponse.json(
      { error: 'Forbidden. Super Administrator privileges required.' },
      { status: 403 }
    );
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Administrator ID is required.' }, { status: 400 });
    }

    if (id === currentUser.id) {
      return NextResponse.json({ error: 'You cannot delete your own administrator account.' }, { status: 400 });
    }

    await AuditLogRepository.createLog({
      administratorId: currentUser.id,
      action: 'ADMIN_DELETED',
      resource: 'administrators',
      resourceId: id,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
