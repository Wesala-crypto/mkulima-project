
const Post = require('../models/Post');
const cloudinary = require('../config/cloudinary');

// CREATE A NEW PRODUCT POST
const createPost = async (req, res) => {
  let uploadedImageId;

  try {
    // Only farmers can publish products
    if (req.user.role !== 'farmer') {
      return res.status(403).json({
        message: 'Only registered farmers can create product posts.'
      });
    }

    const {
      productName,
      category,
      description,
      price,
      quantity,
      unit,
      county
    } = req.body;

    // Validate required fields
    if (
      !productName?.trim() ||
      category === undefined ||
      !description?.trim() ||
      price === undefined ||
      quantity === undefined ||
      !unit?.trim() ||
      !county?.trim()
    ) {
      return res.status(400).json({
        message: 'Please provide all required product details.'
      });
    }

    // Validate category
    const categoryNumber = Number(category);

    if (
      !Number.isInteger(categoryNumber) ||
      categoryNumber < 0 ||
      categoryNumber > 4
    ) {
      return res.status(400).json({
        message: 'Please select a valid product category.'
      });
    }

    // Validate price and quantity
    const productPrice = Number(price);
    const productQuantity = Number(quantity);

    if (
      !Number.isFinite(productPrice) ||
      productPrice < 0 ||
      !Number.isFinite(productQuantity) ||
      productQuantity <= 0
    ) {
      return res.status(400).json({
        message: 'Enter a valid price and quantity.'
      });
    }

    // Require a product photo
    if (!req.file) {
      return res.status(400).json({
        message: 'Please upload a product photo.'
      });
    }

    // Upload image to Cloudinary
    const imageResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: 'mkulima/products',
          resource_type: 'image'
        },
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      );

      stream.end(req.file.buffer);
    });

    uploadedImageId = imageResult.public_id;

    // Save product details and image URL in MongoDB
    const post = await Post.create({
      productName: productName.trim(),
      category: categoryNumber,
      description: description.trim(),
      price: productPrice,
      quantity: productQuantity,
      unit: unit.trim(),
      county: county.trim(),
      imageUrl: imageResult.secure_url,
      imagePublicId: imageResult.public_id,
      seller: req.user._id
    });

    return res.status(201).json({
      message: 'Product posted successfully!',
      post
    });

  } catch (error) {
    console.error('Create post error:', error);

    // Remove uploaded image if saving the post failed
    if (uploadedImageId) {
      try {
        await cloudinary.uploader.destroy(uploadedImageId);
      } catch (cleanupError) {
        console.error('Image cleanup failed:', cleanupError.message);
      }
    }

    return res.status(500).json({
      message: 'Unable to create product post.'
    });
  }
};


// GET ALL ACTIVE PRODUCT POSTS
const getPosts = async (req, res) => {
  try {
    const posts = await Post.find({ status: 'active' })
      .populate('seller', 'fullName farmName phone county')
      .sort({ createdAt: -1 });

    return res.status(200).json({
      count: posts.length,
      posts
    });

  } catch (error) {
    console.error('Get posts error:', error);

    return res.status(500).json({
      message: 'Unable to retrieve product posts.'
    });
  }
};


// GET POSTS CREATED BY LOGGED-IN FARMER
const getMyPosts = async (req, res) => {
  try {
    const posts = await Post.find({
      seller: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      count: posts.length,
      posts
    });

  } catch (error) {
    console.error('Get farmer posts error:', error);

    return res.status(500).json({
      message: 'Unable to retrieve your posts.'
    });
  }
};


// UPDATE A PRODUCT POST
const updatePost = async (req, res) => {
  try {
    const post = await Post.findOne({
      _id: req.params.id,
      seller: req.user._id
    });

    if (!post) {
      return res.status(404).json({
        message: 'Product post not found or access denied.'
      });
    }

    const allowedFields = [
      'productName',
      'category',
      'description',
      'price',
      'quantity',
      'unit',
      'county',
      'status'
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        post[field] = req.body[field];
      }
    });

    await post.save();

    return res.status(200).json({
      message: 'Product updated successfully!',
      post
    });

  } catch (error) {
    console.error('Update post error:', error);

    return res.status(500).json({
      message: 'Unable to update product.'
    });
  }
};


// DELETE A PRODUCT POST
const deletePost = async (req, res) => {
  try {
    const post = await Post.findOne({
      _id: req.params.id,
      seller: req.user._id
    });

    if (!post) {
      return res.status(404).json({
        message: 'Product post not found or access denied.'
      });
    }

    // Delete image from Cloudinary
    if (post.imagePublicId) {
      await cloudinary.uploader.destroy(post.imagePublicId);
    }

    // Delete product from MongoDB
    await post.deleteOne();

    return res.status(200).json({
      message: 'Product post deleted successfully!'
    });

  } catch (error) {
    console.error('Delete post error:', error);

    return res.status(500).json({
      message: 'Unable to delete product.'
    });
  }
};


module.exports = {
  createPost,
  getPosts,
  getMyPosts,
  updatePost,
  deletePost
};
