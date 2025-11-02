const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Page = require('../models/Page');

// @route   GET api/pages
// @desc    Get all pages for a user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const pages = await Page.find({ user: req.user.id }).sort({ date: -1 });
    res.json(pages);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/pages
// @desc    Create a new page
// @access  Private
router.post('/', auth, async (req, res) => {
  const { title, type, color, icon } = req.body;

  try {
    const newPage = new Page({
      title,
      type,
      color,
      icon,
      user: req.user.id,
    });

    const page = await newPage.save();
    res.json(page);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/pages/:id
// @desc    Get page by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const page = await Page.findById(req.params.id);
    if (!page) return res.status(404).json({ msg: 'Page not found' });
    
    // Make sure user owns page
    if (page.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
    
    res.json(page);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Page not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/pages/:id
// @desc    Update a page
// @access  Private
router.put('/:id', auth, async (req, res) => {
  const { title, content, color, icon } = req.body;

  // Build page object
  const pageFields = {};
  if (title) pageFields.title = title;
  if (content) pageFields.content = content;
  if (color) pageFields.color = color;
  if (icon) pageFields.icon = icon;

  try {
    let page = await Page.findById(req.params.id);
    if (!page) return res.status(404).json({ msg: 'Page not found' });
    
    // Make sure user owns page
    if (page.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
    
    page = await Page.findByIdAndUpdate(
      req.params.id,
      { $set: pageFields },
      { new: true }
    );
    
    res.json(page);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Page not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/pages/:id
// @desc    Delete a page
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    let page = await Page.findById(req.params.id);
    if (!page) return res.status(404).json({ msg: 'Page not found' });
    
    // Make sure user owns page
    if (page.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
    
    await Page.findByIdAndRemove(req.params.id);
    res.json({ msg: 'Page removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'Page not found' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = router;