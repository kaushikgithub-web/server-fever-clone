import Message from '../models/Message.js';

export const createMessage = async (req, res) => {
  try {
    const { orderId, message } = req.body;

    const newMsg = await Message.create({
      orderId,
      senderId: req.user.id,
      message,
    });

    res.status(201).json(newMsg);
  } catch (err) {
    res.status(500).json({ error: 'Message creation failed' });
  }
};

export const getMessagesByOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const messages = await Message.find({ orderId }).sort({ timestamp: 1 });
    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
};
