import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  gigId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Gig',
    required: true,
  },
  buyerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  sellerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  deliveryTime: {
    type: Number, // in days
    required: true,
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Delivered', 'Completed'],
    default: 'Pending',
  }
}, { timestamps: true });

export default mongoose.model('Order', orderSchema);
