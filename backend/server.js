import express from 'express' 
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRoute.js'
import cartRouter from './routes/cartRoute.js'
import orderRouter from './routes/orderRoute.js'

// Initialize express
const app = express()

// Configure cloudinary
connectCloudinary()

// Middleware
app.use(express.json())
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true
}));

// Connect database before processing requests
app.use(async (req, res, next)=> {
    try{
        await connectDB();
        next();
    }catch (error){
        console.error("Database connection failed:", error);
        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
})

// API routes
app.use('/api/user',userRouter)
app.use('/api/product',productRouter)
app.use('/api/cart',cartRouter)
app.use('/api/order',orderRouter)

// Health check
app.get('/', (req,res)=>{
    res.status(200).json({
        success: true,
        message: 'E-commerce API is running'
    })
});

// Start local server
if (!process.env.VERCEL){
    const port = process.env.PORT || 4000;

    app.listen(port, () => {
        console.log(`Server started on PORT: ${port}`)
    })
}

// Export Express app for Vercel
export default app;