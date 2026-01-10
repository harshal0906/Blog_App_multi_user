const { default: mongoose } = require("mongoose");

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        require: true
    },
    description: {
        type: String,
        require: true
    },
    author: {
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    blogImg: {
        type: String,
        require: true
    }
})
const BlogModel = mongoose.model("BlogModel", blogSchema);

module.exports = BlogModel;