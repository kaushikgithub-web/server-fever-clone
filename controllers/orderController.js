import Order from '../models/Order.js';

export const createOrder = async (req, res) => {
  const { gigId, price, deliveryTime, sellerId } = req.body;
  const buyerId = req.user.id;

  try {
    const newOrder = new Order({
      gigId,
      buyerId,
      sellerId,
      price,
      deliveryTime,
      status: 'Pending',
    });

    const savedOrder = await newOrder.save();
    res.status(201).json({ message: 'Order created successfully', order: savedOrder });
  } catch (err) {
    console.error('Create Order Error:', err);
    res.status(500).json({ message: 'Failed to create order', error: err.message });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await Order.find({
      $or: [{ buyerId: userId }, { sellerId: userId }]
    })
      .populate('gigId', 'title price')
      .populate('buyerId', 'name avatar')
      .populate('sellerId', 'name avatar');

    res.json(orders);
  } catch (err) {
    console.error('Get Orders Error:', err);
    res.status(500).json({ message: 'Failed to fetch orders', error: err.message });
  }
};
