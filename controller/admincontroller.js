const BlogModel = require('../models/blogMModedl.js');
const fs = require("fs");
const user = require('../models/userModel.js');

const adminPage = async (req, res) => {
    try {

        const data = await BlogModel.find({}).populate("author", "name");
        // console.log(data);

        res.render('adminMainPage', { blogs: data });

    } catch (error) {
        console.log(error)
    }
}

const addBlogPage = (req, res) => {
    return res.render('addBlogPage')
}

const addBlog = async (req, res) => {
    try {
        const id = req.user.id
        const { path } = req.file;
        const blogData = new BlogModel({ ...req.body, blogImg: path, author: id });

        await blogData.save();
        res.redirect('/admin');

    } catch (error) {
        console.log(error)
    }
}

const editForm = async (req, res) => {
    try {
        let data = await BlogModel.findById(req.params.id);
        res.render("editForm", { data });
    } catch (error) {
        console.log(error)
    }
}

const editBlog = async (req, res) => {
    try {
        const { title, description, tag } = req.body;

        let updatedData = { title, description, tag };
        if (req.file) {
            updatedData.blogImg = req.file.path;
        }

        await BlogModel.findByIdAndUpdate(req.params.id, updatedData);

        res.redirect('/admin/profile');
    } catch (error) {
        console.log(error);
    }
};

const deleteBlog = async (req, res) => {
    await BlogModel.findByIdAndDelete(req.params.id);
    res.redirect('/admin');
}

const profile = async (req, res) => {
    const { id } = req.user;
    const data = await BlogModel.find({author: req.user.id}).populate("author", "name");
    const User = await user.findById(id).select("-password");
    // console.log(data);
    
    res.render('profile', { User, blogs: data });
};

module.exports = {
    adminPage, addBlogPage, addBlog, editForm, editBlog, deleteBlog, profile
}