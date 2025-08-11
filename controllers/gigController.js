import Gig from '../models/Gig.js';

export const createGig = async (req, res) => {
  try {
    const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

    const newGig = new Gig({
      ...req.body,
      sellerId: req.user.id,
      images: imagePath ? [imagePath] : [],
    });

    const savedGig = await newGig.save();

    res.status(201).json({
      message: 'Gig created successfully',
      gig: savedGig,
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create gig', error: err.message });
  }
};
export const getMyGigs = async (req, res) => {
  try {
    console.log('➡️ [getMyGigs] req.user:', req.user);

    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: 'Unauthorized: No user info found' });
    }

    const gigs = await Gig.find({ sellerId: req.user.id });
    console.log('➡️ [getMyGigs] gigs found:', gigs);

    res.status(200).json(gigs);
  } catch (err) {
    console.error('❌ Error fetching user gigs:', err);
    res.status(500).json({ message: 'Failed to fetch your gigs', error: err.message });
  }
};


export const getAllGigs = async (req, res) => {
  try {
    const { category, minPrice, maxPrice, deliveryTime } = req.query;

    const filter = {};

    if (category) filter.category = category;
    if (minPrice) filter.price = { ...filter.price, $gte: Number(minPrice) };
    if (maxPrice) filter.price = { ...filter.price, $lte: Number(maxPrice) };
    if (deliveryTime) filter.deliveryTime = { $lte: Number(deliveryTime) };

    const gigs = await Gig.find(filter)
      .populate('sellerId', 'name avatar role')
      .sort({ createdAt: -1 });

    res.json(gigs);
  } catch (err) {
    console.error('Fetch Gigs Error:', err);
    res.status(500).json({ message: 'Failed to fetch gigs', error: err.message });
  }
};

export const getGigById = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id).populate('sellerId', 'name avatar role');

    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }

    res.json(gig);
  } catch (err) {
    console.error('Get Gig Error:', err);
    res.status(500).json({ message: 'Failed to fetch gig', error: err.message });
  }
};

// Delete gig by id (only by owner)
export const deleteGig = async (req, res) => {
  try {
    const gigId = req.params.id;
    const userId = req.user.id; // changed from req.userId to req.user.id

    const gig = await Gig.findById(gigId);
    if (!gig) return res.status(404).json({ message: 'Gig not found' });

    // Check if the logged-in user is the owner of the gig
    if (gig.sellerId.toString() !== userId) {
      return res.status(403).json({ message: 'Not authorized to delete this gig' });
    }

    await gig.deleteOne();

    res.status(200).json({ message: 'Gig deleted successfully' });
  } catch (error) {
    console.error('❌ Delete Gig Error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
