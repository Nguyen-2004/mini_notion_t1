const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const SubPage = require('../models/SubPage');

// @route   GET api/subpages/page/:pageId
// @desc    Get all subpages for a page
// @access  Private
router.get('/page/:pageId', auth, async (req, res) => {
  try {
    const subpages = await SubPage.find({ 
      page: req.params.pageId,
      user: req.user.id 
    }).sort({ date: -1 });
    res.json(subpages);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/subpages
// @desc    Create a new subpage
// @access  Private
router.post('/', auth, async (req, res) => {
  const { title, type, content, dueDate, page } = req.body;

  try {
    const newSubPage = new SubPage({
      title,
      type,
      content,
      dueDate,
      page,
      user: req.user.id,
    });

    const subpage = await newSubPage.save();
    res.json(subpage);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/subpages/:id
// @desc    Get subpage by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const subpage = await SubPage.findById(req.params.id);
    if (!subpage) return res.status(404).json({ msg: 'SubPage not found' });
    
    // Make sure user owns subpage
    if (subpage.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
    
    res.json(subpage);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'SubPage not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   PUT api/subpages/:id
// @desc    Update a subpage
// @access  Private
router.put('/:id', auth, async (req, res) => {
  const { title, content, dueDate, completed } = req.body;

  // Build subpage object
  const subpageFields = {};
  if (title) subpageFields.title = title;
  if (content) subpageFields.content = content;
  if (dueDate) subpageFields.dueDate = dueDate;
  if (completed !== undefined) subpageFields.completed = completed;

  try {
    let subpage = await SubPage.findById(req.params.id);
    if (!subpage) return res.status(404).json({ msg: 'SubPage not found' });
    
    // Make sure user owns subpage
    if (subpage.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
    
    subpage = await SubPage.findByIdAndUpdate(
      req.params.id,
      { $set: subpageFields },
      { new: true }
    );
    
    res.json(subpage);
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'SubPage not found' });
    }
    res.status(500).send('Server Error');
  }
});

// @route   DELETE api/subpages/:id
// @desc    Delete a subpage
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    let subpage = await SubPage.findById(req.params.id);
    if (!subpage) return res.status(404).json({ msg: 'SubPage not found' });
    
    // Make sure user owns subpage
    if (subpage.user.toString() !== req.user.id) {
      return res.status(401).json({ msg: 'Not authorized' });
    }
    
    await SubPage.findByIdAndRemove(req.params.id);
    res.json({ msg: 'SubPage removed' });
  } catch (err) {
    console.error(err.message);
    if (err.kind === 'ObjectId') {
      return res.status(404).json({ msg: 'SubPage not found' });
    }
    res.status(500).send('Server Error');
  }
});

module.exports = router;