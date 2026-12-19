import 'dotenv/config';
import mongoose from 'mongoose';
import { upsertOwnerAccount } from './utils/ownerAccount.js';

try {
  await mongoose.connect(process.env.MONGO_URI);
  const owner = await upsertOwnerAccount();
  console.log(`Owner account ready in MongoDB: ${owner.email}`);
} catch (error) {
  console.error('Could not seed owner account:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
