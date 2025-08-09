const express = require('express');
const userModel = require('../model/user.model');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const authMiddleware = require('../middlewares/auth.middleware');
const multer = require('multer');
const postModel = require('../model/post.model');
const generateCaption = require('../service/ai.service');
const { uploadProfile, uploadFile, deleteProfileImage, deletePost } = require('../service/storage.service');
const { v4: uuidv4 } = require('uuid');

const upload = multer({ storage: multer.memoryStorage() });
const router = express.Router();

// 🔹 Helper: Generate JWT Token
function generateToken(userId) {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

// 🔹 Helper: Cookie options (different for prod vs dev)
function getCookieOptions() {
    return {
        httpOnly: true,
<<<<<<< HEAD
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    };
}
=======
        secure: true,
        sameSite: 'None'
    });
>>>>>>> 2ee1042820c7205786467d9dc5e933cb23e61890

// 📌 Register User
router.post('/register', async (req, res) => {
    try {
        const { username, password, fname, lname, email_id } = req.body;

        if (!username || !password || !fname || !lname || !email_id) {
            return res.status(400).json({ message: "All fields are required" });
        }

        if (await userModel.findOne({ username })) {
            return res.status(409).json({ field: "username", message: "Username already in use" });
        }

        if (await userModel.findOne({ email_id })) {
            return res.status(409).json({ field: "email_id", message: "Email already in use" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            username,
            password: hashedPassword,
            fname,
            lname,
            email_id,
            profile_img: "",
            profile_img_id: ""
        });

        const token = generateToken(user._id);
        res.cookie("token", token, getCookieOptions());

        res.status(201).json({ message: 'User created successfully', user });
    } catch (err) {
        console.error("Register Error:", err.message);
        res.status(500).json({ message: "Server error during registration" });
    }
});
<<<<<<< HEAD

// 📌 Login User
router.post('/login', async (req, res) => {
    try {
        const { email_id, password } = req.body;
        const user = await userModel.findOne({ email_id });
        console.log(user);
        
        if (!user) {
            return res.status(404).json({ message: "Invalid email or password" });
        }

        const isCorrectPassword = await bcrypt.compare(password, user.password);
        if (!isCorrectPassword) {
            return res.status(404).json({ message: "Invalid email or password" });
        }

        const token = generateToken(user._id);
        console.log(token);
        
        res.cookie("token", token, getCookieOptions());

        res.status(200).json({ message: "Login successful" });
        console.log("login successfull");
        
    } catch (err) {
        console.error("Login Error:", err.message);
        res.status(500).json({ message: "Server error during login" });
    }
});

// 📌 Logout User
router.get('/logout', (req, res) => {
    res.clearCookie("token", getCookieOptions());
    res.status(200).json({ message: "Logged out successfully" });
});

// 📌 Get Logged-in User + Posts
=======
>>>>>>> 2ee1042820c7205786467d9dc5e933cb23e61890
router.get('/user', authMiddleware, async (req, res) => {
    try {
        const posts = await postModel.find({ user: req.user._id });
        res.status(200).json({
            message: "User info and posts fetched successfully",
            userData: req.user,
            userPosts: posts
        });
    } catch (err) {
        console.error("User Fetch Error:", err.message);
        res.status(500).json({ message: "Failed to fetch user data" });
    }
});

<<<<<<< HEAD
// 📌 Create Post
=======
    if (!User) {
        return res.status(404).json({
            message: "Invalid user"
        })
    }
    let isCorrectPassword = await bcrypt.compare(password, User.password)

    if (!isCorrectPassword) {
        return res.status(404).json({
            message: "Incorect Password"
        })
    }
    const token = jwt.sign({ id: User._id }, process.env.JWT_SECRET)
    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: 'None'
    });

    res.status(200).json({
        message: "Login successfully"
    })
})
router.get('/logout', (req, res) => {
    res.clearCookie("token"); // Clears the token cookie
    res.status(200).json({ message: "Logged out successfully" });
});
>>>>>>> 2ee1042820c7205786467d9dc5e933cb23e61890
router.post('/posts', authMiddleware, upload.single("Image"), async (req, res) => {
    try {
        const file = req.file;
        if (!file) return res.status(400).json({ message: "No image uploaded" });

        const base64Image = file.buffer.toString("base64");
        const caption = await generateCaption(base64Image);
<<<<<<< HEAD
        if (!caption) return res.status(404).json({ message: "Caption not generated" });

=======
        if (caption == undefined) {
            return res.status(404).json({
                message: "Caption not generated"
            })
        }
>>>>>>> 2ee1042820c7205786467d9dc5e933cb23e61890
        const result = await uploadFile(file.buffer, uuidv4());

        const post = await postModel.create({
            image: result.url,
            caption,
            image_id: result.fileId,
            user: req.user._id
        });

        res.status(200).json({ post });
    } catch (error) {
        console.error("Error creating post:", error.message);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// 📌 Delete Post
router.delete("/posts/:postId", authMiddleware, async (req, res) => {
    try {
        const { postId } = req.params;
        const post = await postModel.findById(postId);

        if (!post) return res.status(404).json({ message: "Post not found" });
        if (post.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Unauthorized" });
        }

        if (post.image_id) {
            try {
                await deletePost(post.image_id);
            } catch (err) {
                console.warn("Image deletion failed:", err.message);
            }
        }

        await postModel.findByIdAndDelete(postId);
        res.status(200).json({ message: "Post deleted successfully" });
    } catch (error) {
        console.error("Delete Post Error:", error.message);
        res.status(500).json({ message: "Server error while deleting post" });
    }
});

// 📌 Upload Profile Picture
router.post('/upload-profile-pic', authMiddleware, upload.single('profileImage'), async (req, res) => {
    try {
        const file = req.file;
        if (!file) return res.status(400).json({ message: "No image uploaded" });

        if (req.user.profile_img_id) {
            try {
                await deleteProfileImage(req.user.profile_img_id);
            } catch (err) {
                console.warn("Old profile image deletion failed:", err.message);
            }
        }

        const result = await uploadProfile(file.buffer, uuidv4());
        const updatedUser = await userModel.findByIdAndUpdate(
            req.user._id,
            { profile_img: result.url, profile_img_id: result.fileId },
            { new: true }
        );

        res.status(200).json({
            message: "Profile image updated successfully",
            imageUrl: result.url,
            user: updatedUser
        });
    } catch (error) {
        console.error('Upload Profile Image Error:', error.message);
        res.status(500).json({ error: 'Failed to upload profile image' });
    }
});

module.exports = router;
