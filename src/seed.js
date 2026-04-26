import mongoose from 'mongoose';
import { faker } from '@faker-js/faker';
import dotenv from 'dotenv';
import { models } from './models.js';

dotenv.config();

const MULTIPLIER = 2; // Change this to increase data volume

async function seedData() {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri === 'your_mongodb_atlas_connection_string_here') {
    console.error('❌ Set MONGODB_URI in .env before seeding!');
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log('✅ Connected to MongoDB for seeding...');

  try {
    // 1. Clear existing data
    console.log('🗑️ Clearing existing data...');
    await Promise.all(Object.values(models).map(model => model.deleteMany({})));

    // 2. Generate Data
    console.log('🌱 Generating new data...');

    // Users
    const usersData = Array.from({ length: 10 * MULTIPLIER }).map(() => ({
      name: faker.person.fullName(),
      email: faker.internet.email(),
      phone: faker.phone.number(),
      website: faker.internet.domainName(),
      company: faker.company.name(),
    }));
    const users = await models.User.insertMany(usersData);
    console.log(`✅ Created ${users.length} Users`);

    // Posts & Albums (tied to Users)
    const postsData = [];
    const albumsData = [];
    const todosData = [];

    users.forEach(user => {
      // 5 posts per user
      for (let i = 0; i < 5; i++) {
        postsData.push({
          userId: user._id,
          title: faker.lorem.sentence(),
          body: faker.lorem.paragraphs(2),
          tags: [faker.word.noun(), faker.word.noun()],
        });
      }
      // 2 albums per user
      for (let i = 0; i < 2; i++) {
        albumsData.push({
          userId: user._id,
          title: faker.lorem.words(3),
        });
      }
      // 5 todos per user
      for (let i = 0; i < 5; i++) {
        todosData.push({
          userId: user._id,
          title: faker.lorem.sentence(),
          completed: faker.datatype.boolean(),
        });
      }
    });

    const posts = await models.Post.insertMany(postsData);
    const albums = await models.Album.insertMany(albumsData);
    const todos = await models.Todo.insertMany(todosData);
    console.log(`✅ Created ${posts.length} Posts, ${albums.length} Albums, ${todos.length} Todos`);

    // Comments (tied to Posts)
    const commentsData = [];
    posts.forEach(post => {
      // 3 comments per post
      for (let i = 0; i < 3; i++) {
        commentsData.push({
          postId: post._id,
          name: faker.lorem.sentence(),
          email: faker.internet.email(),
          body: faker.lorem.paragraph(),
        });
      }
    });
    const comments = await models.Comment.insertMany(commentsData);
    console.log(`✅ Created ${comments.length} Comments`);

    // Photos (tied to Albums)
    const photosData = [];
    albums.forEach(album => {
      // 5 photos per album
      for (let i = 0; i < 5; i++) {
        photosData.push({
          albumId: album._id,
          title: faker.lorem.words(3),
          url: faker.image.urlLoremFlickr({ category: 'abstract' }),
          thumbnailUrl: faker.image.urlLoremFlickr({ width: 150, height: 150 }),
        });
      }
    });
    const photos = await models.Photo.insertMany(photosData);
    console.log(`✅ Created ${photos.length} Photos`);

    // Categories
    const categoriesData = Array.from({ length: 5 * MULTIPLIER }).map(() => ({
      name: faker.commerce.department(),
      description: faker.commerce.productDescription(),
      image: faker.image.urlLoremFlickr({ category: 'business' }),
    }));
    const categories = await models.Category.insertMany(categoriesData);
    console.log(`✅ Created ${categories.length} Categories`);

    // Products
    const productsData = Array.from({ length: 20 * MULTIPLIER }).map(() => ({
      title: faker.commerce.productName(),
      price: parseFloat(faker.commerce.price()),
      description: faker.commerce.productDescription(),
      category: categories[Math.floor(Math.random() * categories.length)].name,
      image: faker.image.urlLoremFlickr({ category: 'product' }),
    }));
    await models.Product.insertMany(productsData);
    console.log(`✅ Created ${productsData.length} Products`);

    // Companies
    const companiesData = Array.from({ length: 15 * MULTIPLIER }).map(() => ({
      name: faker.company.name(),
      catchPhrase: faker.company.catchPhrase(),
      bs: faker.company.buzzPhrase(),
    }));
    await models.Company.insertMany(companiesData);
    console.log(`✅ Created ${companiesData.length} Companies`);

    console.log('🎉 Seeding Complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seedData();
