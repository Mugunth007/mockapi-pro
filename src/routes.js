import express from 'express';
import { models } from './models.js';

export const apiRouter = express.Router();

const generateRoutes = (resourceName, Model) => {
  const router = express.Router();

  // GET all (with pagination & limiting)
  router.get('/', async (req, res) => {
    try {
      const page = parseInt(req.query._page) || 1;
      const limit = parseInt(req.query._limit) || 10;
      const skip = (page - 1) * limit;

      const items = await Model.find().skip(skip).limit(limit);
      const total = await Model.countDocuments();

      // Return a custom header for total count just like jsonplaceholder
      res.set('X-Total-Count', total);
      // Let's also expose the header so frontend can read it
      res.set('Access-Control-Expose-Headers', 'X-Total-Count');
      
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // GET one by ID
  router.get('/:id', async (req, res) => {
    try {
      const item = await Model.findById(req.params.id);
      if (!item) return res.status(404).json({ error: 'Not found' });
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  // POST create
  router.post('/', async (req, res) => {
    try {
      const newItem = new Model(req.body);
      const saved = await newItem.save();
      res.status(201).json(saved);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  // PUT update
  router.put('/:id', async (req, res) => {
    try {
      const updated = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!updated) return res.status(404).json({ error: 'Not found' });
      res.json(updated);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  });

  // DELETE
  router.delete('/:id', async (req, res) => {
    try {
      const deleted = await Model.findByIdAndDelete(req.params.id);
      if (!deleted) return res.status(404).json({ error: 'Not found' });
      res.json({ success: true, id: deleted._id });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  });

  return router;
};

// Bind all 10 resources to create 50 endpoints!
apiRouter.use('/users', generateRoutes('users', models.User));
apiRouter.use('/posts', generateRoutes('posts', models.Post));
apiRouter.use('/comments', generateRoutes('comments', models.Comment));
apiRouter.use('/products', generateRoutes('products', models.Product));
apiRouter.use('/categories', generateRoutes('categories', models.Category));
apiRouter.use('/orders', generateRoutes('orders', models.Order));
apiRouter.use('/todos', generateRoutes('todos', models.Todo));
apiRouter.use('/albums', generateRoutes('albums', models.Album));
apiRouter.use('/photos', generateRoutes('photos', models.Photo));
apiRouter.use('/companies', generateRoutes('companies', models.Company));
