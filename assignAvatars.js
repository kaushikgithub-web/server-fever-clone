import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const assignRandomAvatars = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: 'freelancehub' });

    const users = await User.find({ avatarUrl: { $exists: false } });

    for (const user of users) {
      const avatarUrl = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(user.name)}`;
      user.avatarUrl = avatarUrl;
      await user.save();
      console.log(`✅ Avatar added for: ${user.name}`);
    }

    console.log('🎉 Done assigning avatars!');
    mongoose.disconnect();
  } catch (err) {
    console.error('❌ Error:', err.message);
  }
};

assignRandomAvatars();
