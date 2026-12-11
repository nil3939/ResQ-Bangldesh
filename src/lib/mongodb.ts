import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = global.mongooseCache || { conn: null, promise: null };
global.mongooseCache = cached;

export async function connectToMongoDB(): Promise<typeof mongoose | null> {
  if (!MONGODB_URI || MONGODB_URI.includes('localhost:27017')) {
    return null;
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 4000,
      })
      .catch((err) => {
        console.warn('MongoDB connection failed, using in-memory store:', err.message);
        cached.promise = null;
        throw err;
      });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch {
    return null;
  }
}

const UserSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String, default: '' },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['citizen', 'volunteer', 'admin'], required: true },
    district: { type: String, default: 'Dhaka' },
    address: { type: String, default: '' },
    skills: { type: [String], default: [] },
    availability: { type: String, default: 'Available' },
    emergencyContact: { type: mongoose.Schema.Types.Mixed },
    badges: { type: [String], default: [] },
    stats: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const MongoUser = mongoose.models.User || mongoose.model('User', UserSchema);
