const express = require('express');
const { adminPage, addBlogPage, addBlog, editForm, editBlog, deleteBlog, profile } = require('../controller/admincontroller');
const upload = require('../middleware/multer.js');
const authMiddleware = require('../middleware/auth.js');
const router = express.Router();

router.get('/', authMiddleware, adminPage);
router.get('/addBlog', authMiddleware, addBlogPage);
router.post('/addBlog', authMiddleware, upload.single("blogImg"), addBlog);
router.get("/editBlog/:id", authMiddleware, editForm);
router.post('/editBlog/:id', authMiddleware, upload.single("blogImg"), editBlog);
router.get('/delete-blog/:id', authMiddleware, deleteBlog);
router.get('/profile', authMiddleware, profile);


module.exports = router;