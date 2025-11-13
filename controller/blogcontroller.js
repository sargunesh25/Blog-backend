const blogs = require("../models/Blog");

exports.createBlog = async (req,res)=>{
    const blog = await blogs.create({...req.body, userId: req.user.id});
    res.json({message: "Blog created ✅", blog}); 
}

exports.getBlogs = async(req,res)=>{
    const allBlogs = await blogs.find();
    res.json(allBlogs);
}

exports.getablog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate("userId", "name email");
    if (!blog) return res.status(404).json({ message: "Blog not found ❌" });

    // Increment views
    blog.views += 1;
    await blog.save();

    res.json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.deleteBlog = async(req,res)=>{
    await blogs.findByIdAndDelete(req.params.id);
    res.json({message: "Blog deleted ✅"});
}

exports.updateBlog = async(req,res)=>{
    const Blog = await blogs.findById(req.params.id);
    if(!Blog){
        return res.status(404).json({message: "Blog not found ❌"});
    }
    if(blog.userId.toString() !== req.user.id){
        return res.status(403).json({message: "Unauthorized Can't edite the Blog❌"});
    }
    const updatedBlog = await blogs.findByIdAndUpdate(req.params.id, req.body, {new: true});
    res.json({message: "Blog updated ✅", updatedBlog});
}

exports.toggleLike = async (req, res) => {
    try{
        blog = await blogs.findById(req.params.id);
        if(!blog){
            return res.status(404).json({message: "Blog not found ❌"});
        }
        const userId = req.user.id;
        const index = blog.likes.indexOf(userId);
        if(index === -1){
            blog.likes.push(userId);
            await blog.save();
            console.log(blog.length ,"likes");
            return res.json({message: "Blog liked ✅", blog});
        }
        if (blog.likes.includes(userId)) {
            // Unlike
            blog.likes = blog.likes.filter((id) => id.toString() !== userId);
            await blog.save();
            console.log(blogs.length ,"likes");
            return res.json({ message: "Unliked ❤️‍🔥", totalLikes: blog.likes.length });
        }
    }catch(error){
        console.error(error);
        res.status(500).json({message: "Server Error ❌"});
    }   
};
