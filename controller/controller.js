import { cartData, categoryData, orderData, productData, userData } from "../model/productSchema.js"
import bcrypt from 'bcryptjs';
import { LocalStorage } from 'node-localstorage'
var localStorage = new LocalStorage('./scratch');


export const gethome = async (req, res) => {
    try {
        const products = await productData.find({ isDeleted: false }).limit(4)
        const Bangles = await productData.find({ isDeleted: false, category: "Bangles" }).limit(4)

        res.render('index', { products, Bangles })
    } catch (error) {
        console.log("error on incrt porduct ", error)
    }
}

export const getdasbord = async (req, res) => {
    const totalproducts = await productData.countDocuments({ isDeleted: false });
    const totalData = await orderData.aggregate([
        {
            $group: {
                _id: null,
                totalSum: {
                    $sum: "$Total"
                }
            }
        }
    ]);
    const category = await categoryData.find({})
    const products = await productData.find({ isDeleted: false })
    const order = await orderData.find()
    const totalRevenue = totalData[0]?.totalSum || 0;
    const orders = await orderData.countDocuments({});
    res.render('dasbord', { totalproducts, totalRevenue, orders, products, order, category })
}

export const deleteproudt = async (req, res) => {
    const { productid } = req.query
    console.log(productid, "lllllllll")
    await productData.updateOne(
        { _id: productid }, // Filter: Find a document where name is "Alice"
        { $set: { isDeleted: true } } // Update: Set the age and grade fields
    )
    res.redirect('/dashobrd')
}
export const addcategory = (req, res) => {
    const { name, discription } = req.body
    categoryData.insertOne({
        Category: name,
        Discription: discription
    })
    res.redirect('/dashobrd')

}

export const deletecategory = async (req, res) => {
    const { categoryid } = req.query
    await categoryData.deleteOne({
        _id: categoryid
    })
    res.redirect('/dashobrd')

}

export const updatestus = async (req, res) => {
    const { categorys } = req.body
    const { productid } = req.query
    await orderData.updateOne(
        { _id: productid },
        { $set: { Status: categorys } }
    )
    console.log(productid, categorys)
    res.redirect('/order')
}
export const getorders = async (req, res) => {
    const totalproducts = await productData.countDocuments({ isDeleted: false });
    const totalData = await orderData.aggregate([
        {
            $group: {
                _id: null,
                totalSum: {
                    $sum: "$Total"
                }
            }
        }
    ]);
    const orderdata = await orderData.find({})
    const totalRevenue = totalData[0]?.totalSum || 0;
    const orders = await orderData.countDocuments({});
    //     ,{totalproducts,totalRevenue,orderscount,orders}
    res.render('orders', { totalproducts, orders, totalRevenue, orderdata })
}

// --------------------@adminUserdata------------------


export const getuserdata = async (req, res) => {
    const user = await userData.find({ Roll: "user" })
    res.render('user', { user })
}

export const block = async (req, res) => {
    const { userid } = req.query

    await userData.updateOne(
        { _id: userid }, // Filter: Find a document where name is "Alice"
        { $set: { isBlock: true } } // Update: Set the age and grade fields
    )
    res.redirect('/admin/userdata')

}
export const unblock = async (req, res) => {
    const { userid } = req.query
    await userData.updateOne(
        { _id: userid }, // Filter: Find a document where name is "Alice"
        { $set: { isBlock: false } } // Update: Set the age and grade fields
    )
    res.redirect('/admin/userdata')
}

export const getporducts = async (req, res) => {
    const { catary } = req.query
    console.log(catary, "this is the category")
    if (catary == 'Rings') {
        const products = await productData.find({ isDeleted: false, category: "Rings" })
        res.render('porducts', { products })
    } else if (catary == 'Earrings') {
        const products = await productData.find({ isDeleted: false, category: "Earrings" })
        res.render('porducts', { products })
    } else if (catary == 'Bangles') {
        const products = await productData.find({ isDeleted: false, category: "Bangles" })
        res.render('porducts', { products })
    } else if (catary == 'Bracelets') {
        const products = await productData.find({ isDeleted: false, category: "Bracelets" })
        res.render('porducts', { products })
    } else if (catary == 'Necklaces') {
        const products = await productData.find({ isDeleted: false, category: "Necklaces" })
        res.render('porducts', { products })
    } else {
        const products = await productData.find({ isDeleted: false })
        res.render('porducts', { products })
    }



}

// --------------------@addporduct------------------

export const addProduct = async (req, res) => {
    try {
        const { proName, proPrice, GoldKarat, proDescription, metalColor, proSize, categorys } = req.body
        console.log(categorys, "KKKK")
        const file = req.file;
        console.log(file)
        productData.insertOne({
            Name: proName,
            Price: proPrice,
            Karat: GoldKarat,
            Description: proDescription,
            Size: proSize,
            colors: metalColor,
            Image: file.filename,
            category: categorys
        })

        res.redirect('/dashobrd')
    } catch (error) {
        console.log(error)
        res.send(error)
    }

}

// --------------------@singup------------------
export const getSingup = (req, res) => {
    res.render('singup')
}

export const singup = async (req, res) => {
    const { userName, email, password } = req.body

    if (userName.length > 0) {
        const useris = await userData.findOne({
            User: userName
        })

        if (!useris) {

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            userData.insertOne({
                User: userName,
                Email: email,
                Password: hashedPassword
            })
            res.redirect('/')
        } else {
            res.send("user name alredy")
        }
    } else {
        res.send("user name is null")
    }

}

// --------------------@login------------------
export const getLogin = (req, res) => {
    const message = ""
    res.render('login', { message })
}

export const login = async (req, res) => {
    const { userName, password } = req.body

    if (userName.length > 0) {
        const useris = await userData.findOne({
            User: userName
        })

        if (!useris) {
            res.send("Check user name ")
        } else {
            if (useris.isBlock == false) {
                const isMatch = await bcrypt.compare(password, useris.Password);
                if (!isMatch) {
                    return res.send("Invalid password");
                }
                if (useris.Roll === "Admin") {
                    localStorage.setItem('useridtoken', useris._id);
                    res.redirect("/dashobrd");
                
                } else if (useris.isBlock===true){
                    res.redirect('/user/blocked')
                    console.log("user is blocked")
                } else {
                    localStorage.setItem('useridtoken', useris._id);
                    req.session.userid = useris._id;
                    const local = localStorage.getItem('useridtoken')
                    console.log(local, "<<<<<<<<>>>>>>>>>>>")
                    res.redirect("/")
                }
            } else {
                const message = "block"
                res.render('login', { message })
            }

        }
    } else {
        res.send("user name is null")
    }

}
export const logout = async (req, res) => {

    localStorage.removeItem('useridtoken')
    res.redirect("/");

}
// --------------------@porfile------------------

export const getprofile = async (req, res) => {
    const userid = localStorage.getItem('useridtoken');


    const user = await userData.findOne({ _id: userid })
    const orders = await orderData.find({ Userid: userid })
    res.render('profile', { user, orders })

}


// --------------------@productDetiles------------------

export const getProductDetiles = async (req, res) => {
    const { productid } = req.query
    const porduct = await productData.findOne({
        _id: productid
    })
    res.render('productdeltiles', { porduct })
}

// --------------------@cart------------------


export const getCart = async (req, res) => {

    const userid = localStorage.getItem('useridtoken');

    const carts = await cartData.find({ Userid: userid });

    const totalData = await cartData.aggregate([
        { $match: { Userid: userid } },
        {
            $group: {
                _id: null,
                totalSum: {
                    $sum: { $multiply: ["$Price", "$Qtn"] }
                }
            }
        }
    ]);

    const totalAmount = totalData[0]?.totalSum || 0;

    console.log("Total:", totalAmount);

    res.render('cart', { carts, totalAmount });
}
export const addtocart = async (req, res) => {

    const { productid } = req.query
    const product = await productData.findOne({ _id: productid })

    const cart = await cartData.findOne({ Productid: productid })
    console.log(cart, ">>>>>><<<<<<<<", productid)
    if (cart == null) {
        const userid = localStorage.getItem('useridtoken')
        cartData.insertOne({
            Userid: userid,
            Name: product.Name,
            Image: product.Image,
            Price: product.Price,
            Productid: productid
        })
        res.redirect('cart')
    } else {
        await cartData.updateOne(
            { Productid: productid }, // Filter: Find a document where name is "Alice"
            { $set: { Qtn: cart.Qtn + 1 } } // Update: Set the age and grade fields
        )
        res.redirect('cart')

    }

}
export const addqnt = async (req, res) => {
    const { cardid } = req.query
    const productid = await cartData.findOne({ _id: cardid })
    await cartData.updateOne(
        { Productid: productid.productid },
        { $set: { Qtn: productid.Qtn + 1 } }
    )
    res.redirect('/cart')
}
export const mainesqnt = async (req, res) => {
    const { cardid } = req.query
    console.log(cardid, "kkkk")
    const productid = await cartData.findOne({ _id: cardid })
    await cartData.updateOne(
        { Productid: productid.productid },
        { $set: { Qtn: productid.Qtn + -1 } }
    )
    res.redirect('/cart')
}
export const removecart = async (req, res) => {
    const { cartid } = req.query
    await cartData.deleteOne({ _id: cartid });
    res.redirect('/cart')
}

// --------------------@buy------------------

export const getbuy = async (req, res) => {

    const userid = localStorage.getItem('useridtoken')


    const carts = await cartData.find({ Userid: userid })

    let totalAmount = 0

    carts.forEach(item => {
        totalAmount += item.Price * item.Qtn
    })

    res.render("buy", { carts, totalAmount })

}

export const buy = async (req, res) => {

    const userids = localStorage.getItem('useridtoken')
    // ✅ correct way

    const carts = await cartData.find({ Userid: userids });

    const cartIds = carts.map(cart => cart._id);

    const { name, phone, email, address, city, pincode, payment } = req.body;

    let totalAmount = 0;

    carts.forEach(item => {
        totalAmount += item.Price * item.Qtn;
    });

    //date
    const today = new Date();

    const day = today.getDate();
    const month = today.getMonth() + 1; // month starts from 0
    const year = today.getFullYear();

    const currentDate = `${day}-${month}-${year}`;

    await orderData.insertOne({
        FullName: name,
        Phone: phone,
        Email: email,
        Address: address,
        City: city,
        Pincode: pincode,
        Payment: payment,
        cards: cartIds,
        Total: totalAmount,
        Userid: userids,
        Date: currentDate
    });

    await cartData.deleteMany({ Userid: userids });

    res.redirect("/");
};

export const getblock= (req,res)=>{
    res.render('block')
}