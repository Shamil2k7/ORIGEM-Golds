
import { mongoose } from "mongoose";
export const addproductschema = new mongoose.Schema({

    Name: {
        type: String,
        require: true,
        uppercase: true
    },
    category:{
        type: String,
        require: true
    },
    Price: {
        type: Number,
        require: true
    },
    Karat:{
        type: String,
        require: true
    },
    Description: {
        type: String,
    },
    Size:{
        type:Number
    },
    colors: [
        {
            type: String
        }
    ],
    Image:{
        type:String
    },
    isDeleted: {
        type: Boolean,
        require: true,
        default: false
    }
})

export const productData = mongoose.model("product", addproductschema)

export const userschema = new mongoose.Schema({

    User: {
        type: String,
        require: true
    },
    Email: {
        type: String,
        require: true
    },
    Password:{
        type: String,
        require: true
    },
    Roll: {
        type: String,
        default:"user"
    },
    isBlock:{
        type:Boolean,
        default:false
    }
})

export const userData = mongoose.model("User", userschema)

export const cartschema = new mongoose.Schema({

    Userid: {
        type: String,
        require: true
    },
    Productid:{
        type: String,
        require: true
    },
    Name: {
        type: String,
        require: true
    },
    Image:{
        type: String,
        require: true
    },
    Price: {
        type: Number,
        require:true
    },
    Qtn: {
        type: Number,
        default:1
    }
})

export const cartData = mongoose.model("Cart", cartschema)

export const orderschema = new mongoose.Schema({

    FullName: {
        type: String,
        require: true
    },
    Userid:{
        type:String,
        require:true
    },
    Phone:{
        type: Number,
        require: true
    },
    Email: {
        type: String,
        require: true
    },
    Address:{
        type: String,
        require: true
    },
    City: {
        type: String,
        require:true
    },
    Pincode: {
        type: Number,
        // default:1
    },
    Payment:{
        type:String,
        require:true
    },
    Total:{
        type:Number,
        require:true
    },
    Status:{
        type:String,
        default:"shipped"
    },
    cartIds: [
        {
            type:String
        }
    ],
    Date:{
        type:String,
        require:true
    }
})

export const orderData = mongoose.model("Order", orderschema)

export const categoryschema = new mongoose.Schema({

    Category:{
        type:String,
        require:true
    },
    Discription:{
        type:String,
        require:true
    }
    
})

export const categoryData = mongoose.model("category", categoryschema)