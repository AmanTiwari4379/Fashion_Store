import jwt from 'jsonwebtoken'

const adminAuth = async (req,res,next) => {
    try {
        const { token } = req.headers;
        if (!token) {
            return res.json({success:false,message:"Not Authorised Login Again"})
        }
        const token_decode = jwt.verify(token,process.env.JWT_SECRET);
        if (token_decode.role !== "admin" || token_decode.email !== process.env.ADMIN_EMAIL) {
            return res.status(401).json({success:false,message:"Not Authorised Login Again"})
        }
        next();
    } catch (error) {
        console.log(error);
        res.status(401).json({success:false,message: "Invalid or expired token"})
    }
}
export default adminAuth