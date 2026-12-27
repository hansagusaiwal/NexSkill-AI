import mongoose from 'mongoose';

export async function connectDB() {
  const uri = (process.env.MONGODB_URI || '').trim();
  const hasPlaceholderPassword = uri.includes('<db_password>') || /<[^>]+>/.test(uri);

  if (!uri || hasPlaceholderPassword) {
    console.warn('⚠️  MongoDB URI is missing or still uses placeholder values.');
    console.warn('⚠️  Set a valid MONGODB_URI in server/.env to enable persistence.');
    console.warn('⚠️  Running without MongoDB — results will not be persisted.');
    return;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✅ MongoDB connected:', uri);
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    // Don't crash server if MongoDB is unavailable — gracefully degrade
    console.warn('⚠️  Running without MongoDB — results will not be persisted.');
  }
}
