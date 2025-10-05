// Database connection helper with optional in-memory MongoDB for development
const mongoose = require('mongoose');

let memoryServer = null;

async function connectDB() {
  const useMemory = process.env.USE_IN_MEMORY_DB === 'true';
  const uri = process.env.MONGODB_URI;

  if (!useMemory && uri) {
    // Try normal MongoDB connection first
    try {
      await mongoose.connect(uri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log('MongoDB connected successfully');
      return;
    } catch (err) {
      console.error('MongoDB connection error:', err);
      if (!useMemory) throw err;
    }
  }

  if (useMemory) {
    try {
      // Support both CommonJS and ESM versions of mongodb-memory-server
      let MongoMemoryServer;
      try {
        ({ MongoMemoryServer } = require('mongodb-memory-server'));
      } catch (requireErr) {
        // If ESM, use dynamic import
        const esm = await import('mongodb-memory-server');
        MongoMemoryServer = esm.MongoMemoryServer || esm.default?.MongoMemoryServer || esm.default;
      }

      if (!MongoMemoryServer) throw new Error('MongoMemoryServer not available');

      memoryServer = await MongoMemoryServer.create();
      const memUri = memoryServer.getUri();
      await mongoose.connect(memUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log('In-memory MongoDB started');
    } catch (err) {
      console.error('Failed to start in-memory MongoDB:', err);
      throw err;
    }
  }
}

async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}

module.exports = { connectDB, disconnectDB };