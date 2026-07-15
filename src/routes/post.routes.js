const express = require("express")
const router = express.Router();
const multer = require("multer");
const authMiddleware = require("../middleware/auth.middleware");
const postController = require("../controllers/post.controller")
const upload = multer({
    storage: multer.memoryStorage(),
});
router.post(
    "/create-post",
    authMiddleware,
    upload.single("image"),
    postController.createPost
)

router.get("/get-posts", postController.getAllPosts);

router.get("/user-posts",
    authMiddleware,
    postController.getUserPosts
)

module.exports = router;
