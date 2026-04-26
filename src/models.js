import mongoose from 'mongoose';

// 1. User
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  website: String,
  company: String,
}, { timestamps: true });

// 2. Post
const postSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  body: String,
  tags: [String],
}, { timestamps: true });

// 3. Comment
const commentSchema = new mongoose.Schema({
  postId: { type: mongoose.Schema.Types.ObjectId, ref: 'Post' },
  name: String,
  email: String,
  body: String,
}, { timestamps: true });

// 4. Product
const productSchema = new mongoose.Schema({
  title: String,
  price: Number,
  description: String,
  category: String,
  image: String,
}, { timestamps: true });

// 5. Category
const categorySchema = new mongoose.Schema({
  name: String,
  description: String,
  image: String,
}, { timestamps: true });

// 6. Order
const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
  total: Number,
  status: { type: String, enum: ['pending', 'shipped', 'delivered', 'cancelled'], default: 'pending' }
}, { timestamps: true });

// 7. Todo
const todoSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  completed: { type: Boolean, default: false },
}, { timestamps: true });

// 8. Album
const albumSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
}, { timestamps: true });

// 9. Photo
const photoSchema = new mongoose.Schema({
  albumId: { type: mongoose.Schema.Types.ObjectId, ref: 'Album' },
  title: String,
  url: String,
  thumbnailUrl: String,
}, { timestamps: true });

// 10. Company
const companySchema = new mongoose.Schema({
  name: String,
  catchPhrase: String,
  bs: String,
}, { timestamps: true });

export const models = {
  User: mongoose.model('User', userSchema),
  Post: mongoose.model('Post', postSchema),
  Comment: mongoose.model('Comment', commentSchema),
  Product: mongoose.model('Product', productSchema),
  Category: mongoose.model('Category', categorySchema),
  Order: mongoose.model('Order', orderSchema),
  Todo: mongoose.model('Todo', todoSchema),
  Album: mongoose.model('Album', albumSchema),
  Photo: mongoose.model('Photo', photoSchema),
  Company: mongoose.model('Company', companySchema),
};
