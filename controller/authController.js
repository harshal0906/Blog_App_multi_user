const User = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        //console.log(user);
        if (!user) {
            return res.render('errorPage');
        }

        const isValid = await bcrypt.compare(password, user.password);
        // console.log(isValid);

        if (!isValid) {
            return res.render('errorPage');
        }

        const token = jwt.sign({
            userID: user._id,
            email: user.email
        }, process.env.JWT_SECRET, {
            expiresIn: "1h"
        })
        // console.log(token);

        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 1 * 60 * 60 * 1000
        })

        return res.redirect('/admin');
    } catch (error) {
        console.log(error);
        return res.status(500).send('Server error');
    }
};

const loginPage = (req, res) => {
    res.render('login')
}
const signupPage = (req, res) => {
    res.render('signup')
}

const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.render('emaiExist');
        }

        const hashedpassword = await bcrypt.hash(password, 10);
        // console.log(hashedpassword);

        const newUser = await User.create({
            name, email, password: hashedpassword
        })
        await newUser.save();
        return res.redirect('/auth/login');
    } catch (error) {
        console.log(error);
    }
};

module.exports = {
    loginUser,
    signup,
    signupPage,
    loginPage,
};
