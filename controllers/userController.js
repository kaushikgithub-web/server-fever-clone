import User from "../models/User.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password'); // Hide passwords
    res.status(200).json(users);
  } catch (error) {
    console.error('❌ Failed to get users:', error);
    res.status(500).json({ message: 'Server error while fetching users' });
  }
};
