const userModel = require("../models/user.model");
const postModel = require("../models/post.model");
const uploadFile = require("../services/storage.service");

exports.createPost = async (req, res) => {
    try {
        if (!req.file)
            return res.status(400).json({ message: "file is requires" })
        const result = await uploadFile(req.file.buffer);
        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption,
            owner: req.userId,
        })
        await userModel.findByIdAndUpdate(req.userId, {
            $push: { posts: post._id }
        });
        res.status(201).json({ success: true, message: "Post created successfully" });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Error" })
    }
}

exports.getAllPosts = async (req, res) => {
    try {
        const posts = await postModel
            .find()
            .populate("owner", "username")
            .sort({ createdAt: -1 });
        res.status(200).json({ posts });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Error fetching posts" });
    }
}

exports.getUserPosts = async (req, res) => {
    try {
        const posts = await userModel
            .findById(req.userId)
            .populate("posts");

        res.status(200).json({ posts });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: "Error fetching user posts" });
    }
}