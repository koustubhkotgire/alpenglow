import User from '../models/User.js';

export async function upsertOwnerAccount() {
  const owner = {
    firstName: process.env.OWNER_FIRST_NAME || 'Admin',
    lastName: process.env.OWNER_LAST_NAME || 'User',
    mobile: process.env.OWNER_MOBILE || '9000000000',
    email: (process.env.OWNER_EMAIL || 'admin@alpenglow.test').trim().toLowerCase(),
    password: process.env.OWNER_PASSWORD || 'admin123',
    role: 'admin',
  };

  let account = await User.findOne({ email: owner.email });
  if (!account) account = new User(owner);
  else Object.assign(account, owner);
  await account.save();
  return account;
}
