import { NextResponse } from 'next/server';
import { resqStore } from '@/lib/store';
import { connectToMongoDB, MongoUser } from '@/lib/mongodb';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, UserRole } from '@/types';

const JWT_SECRET = process.env.JWT_SECRET || 'resq_bangladesh_super_secret_jwt_key_2026_secure';

function getDashboardRedirect(role: UserRole): string {
  switch (role) {
    case 'admin':
      return '/admin';
    case 'volunteer':
      return '/volunteer';
    case 'citizen':
    default:
      return '/citizen';
  }
}

function sanitizeUser(user: User): Omit<User, 'password'> {
  const { password, ...safeUser } = user;
  return safeUser;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      action,
      email,
      password,
      token: bodyToken,
      name,
      phone,
      role,
      district,
      address,
      skills,
      availability,
      emergencyContact,
    } = body;

    // 0. VERIFY EXISTING JWT SESSION
    if (action === 'verify') {
      const authHeader = req.headers.get('authorization');
      const token = bodyToken || (authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null);

      if (!token) {
        return NextResponse.json({ valid: false, error: 'Missing authentication token' }, { status: 401 });
      }

      try {
        const decoded = jwt.verify(token, JWT_SECRET) as { id: string; email: string; role: UserRole };
        const user = resqStore.getUserByEmail(decoded.email) || resqStore.getUserById(decoded.id);
        if (!user || user.role !== decoded.role) {
          return NextResponse.json({ valid: false, error: 'Session user no longer valid' }, { status: 401 });
        }

        return NextResponse.json({
          valid: true,
          user: sanitizeUser(user),
        });
      } catch {
        return NextResponse.json({ valid: false, error: 'Invalid or expired token' }, { status: 401 });
      }
    }

    // 1. REGISTRATION (SIGN UP)
    if (action === 'register') {
      if (!email || !password || !name) {
        return NextResponse.json({ error: 'Full name, email, and password are required.' }, { status: 400 });
      }

      if (typeof password !== 'string' || password.length < 6) {
        return NextResponse.json({ error: 'Password must be at least 6 characters long.' }, { status: 400 });
      }

      const normalizedEmail = email.trim().toLowerCase();
      const existing = resqStore.getUserByEmail(normalizedEmail);
      if (existing) {
        return NextResponse.json(
          { error: 'An account with this email already exists. Please sign in instead.' },
          { status: 400 }
        );
      }

      if (role !== 'citizen' && role !== 'volunteer' && role !== 'admin') {
        return NextResponse.json({ error: 'Please select a valid role: citizen, volunteer, or admin.' }, { status: 400 });
      }

      const targetRole: UserRole = role;
      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = resqStore.createUser({
        name: name.trim(),
        email: normalizedEmail,
        phone: phone || '+880 1700-000000',
        password: hashedPassword,
        role: targetRole,
        district: district || 'Dhaka',
        address: address || `${district || 'Dhaka'}, Bangladesh`,
        isVerified: true,
        skills: targetRole === 'volunteer' ? skills || ['Disaster Volunteer', 'First Aid'] : undefined,
        availability: targetRole === 'volunteer' ? availability || 'Available' : undefined,
        currentLocation: { lat: 23.8103, lng: 90.4125 },
        emergencyContact: emergencyContact || {
          name: 'Family Emergency Contact',
          phone: '+880 1800-000000',
          relation: 'Family',
        },
        stats:
          targetRole === 'volunteer'
            ? { missionsCompleted: 0, peopleHelped: 0, rating: 5.0, hoursContributed: 0 }
            : undefined,
        badges: targetRole === 'volunteer' ? ['New Volunteer'] : undefined,
      });

      const token = jwt.sign(
        { id: newUser.id, email: newUser.email, role: newUser.role, name: newUser.name },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      // Persist to MongoDB Atlas if configured
      try {
        const db = await connectToMongoDB();
        if (db) {
          await MongoUser.findOneAndUpdate(
            { email: newUser.email },
            {
              id: newUser.id,
              name: newUser.name,
              email: newUser.email,
              phone: newUser.phone,
              passwordHash: hashedPassword,
              role: newUser.role,
              district: newUser.district,
              address: newUser.address,
              skills: newUser.skills || [],
              availability: newUser.availability || 'Available',
              emergencyContact: newUser.emergencyContact,
              badges: newUser.badges || [],
              stats: newUser.stats,
            },
            { upsert: true, new: true }
          );
        }
      } catch (dbErr) {
        console.warn('MongoDB user save skipped:', dbErr);
      }

      return NextResponse.json({
        success: true,
        user: sanitizeUser(newUser),
        token,
        redirectUrl: getDashboardRedirect(newUser.role),
        message: `Welcome, ${newUser.name}! Your ${newUser.role.toUpperCase()} account is ready.`,
      });
    }

    // 2. SIGN IN / LOGIN
    if (!email || !password) {
      return NextResponse.json({ error: 'Both email and password are required to sign in.' }, { status: 400 });
    }

    let user = resqStore.getUserByEmail(email.trim().toLowerCase());
    if (!user) {
      try {
        const db = await connectToMongoDB();
        if (db) {
          const mongoDoc: any = await MongoUser.findOne({ email: email.trim().toLowerCase() }).lean();
          if (mongoDoc) {
            user = {
              id: mongoDoc.id,
              name: mongoDoc.name,
              email: mongoDoc.email,
              phone: mongoDoc.phone,
              password: mongoDoc.passwordHash,
              role: mongoDoc.role,
              district: mongoDoc.district,
              address: mongoDoc.address,
              isVerified: true,
              skills: mongoDoc.skills,
              availability: mongoDoc.availability,
              emergencyContact: mongoDoc.emergencyContact,
              badges: mongoDoc.badges,
              stats: mongoDoc.stats,
              createdAt: mongoDoc.createdAt?.toISOString?.() || new Date().toISOString(),
            } as User;
          }
        }
      } catch (dbErr) {
        console.warn('MongoDB user lookup skipped:', dbErr);
      }
    }
    if (!user) {
      return NextResponse.json(
        { error: 'No account found with this email. Please sign up first.' },
        { status: 401 }
      );
    }

    // Strict password verification
    let isMatch = false;
    if (user.password && (user.password.startsWith('$2a$') || user.password.startsWith('$2b$'))) {
      isMatch = await bcrypt.compare(password, user.password);
    } else if (user.password) {
      isMatch = password === user.password;
    } else {
      // Seed accounts without an explicit password field default to 'password123'
      isMatch = password === 'password123';
    }

    if (!isMatch) {
      return NextResponse.json({ error: 'Incorrect password. Please try again.' }, { status: 401 });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return NextResponse.json({
      success: true,
      user: sanitizeUser(user),
      token,
      redirectUrl: getDashboardRedirect(user.role),
      message: `Signed in successfully as ${user.name} (${user.role.toUpperCase()})`,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Authentication processing error' }, { status: 500 });
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const role = searchParams.get('role');
  const email = searchParams.get('email');

  if (email) {
    const user = resqStore.getUserByEmail(email);
    return NextResponse.json({ user: user ? sanitizeUser(user) : null });
  }

  let users = resqStore.getUsers().map(sanitizeUser);
  if (role) {
    users = users.filter((u) => u.role === role);
  }
  return NextResponse.json({ users });
}
