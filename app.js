const express = require('express');
const app = express();
const mongoose = require('mongoose');
const dotenv=require('dotenv');
const multer = require('multer');
const session=require("express-session")
const { gethome, getdasbord, addProduct, getporducts, getProductDetiles, getLogin, getSingup, login, singup, getprofile, logout, getCart, addqnt, addtocart, mainesqnt, removecart, getbuy, buy, deleteproudt, getorders, updatestus, getuserdata, block, unblock, addcategory, deletecategory, getblock } = require('./controller/controller');
const { isLogin } = require('./middleware/loginmiddleware');
dotenv.config();



const dbURI = process.env.DBURL;

mongoose.connect(dbURI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('Connection error:', err));


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/image'); // FIXED
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage});




app.use(express.urlencoded({ extended: true }));
app.use(express.json())
app.use(express.static("public"));
app.use(session({
    secret: "origem-secret",
    resave: false,
    saveUninitialized: true
}));

app.set('view engine', 'ejs');
app.set('views', './view');

app.get('/', gethome);
app.get('/dashobrd', getdasbord);
app.post('/addproduct',upload.single('file'),addProduct);
app.get('/delete',deleteproudt)
app.get('/order',getorders)
app.post('/status',updatestus)
app.post('/category',addcategory)

app.get('/deletcategory',deletecategory)
app.get('/admin/userdata',getuserdata)
app.get('/block',block)
app.get('/unblock',unblock)


app.get('/porducts', getporducts);
app.get('/detiles', getProductDetiles);

app.get('/login',getLogin)
app.get('/logout',logout)
app.post('/login',login)


app.get('/singup',getSingup)
app.post('/singup',singup)

app.get('/cart',isLogin,getCart)
app.get('/addtocart',isLogin,addtocart)
app.get('/removecart',removecart)
app.get('/addoneqtn',addqnt)
app.get('/mainesoneqtn',mainesqnt)

app.get('/buy',getbuy)
app.post('/buy',buy)

app.get('/profile',isLogin,getprofile)

app.get('/categories', async (req, res) => {
    const categories = await Category.find();
    // Pass a 'status' query param if coming from a successful POST
    res.render('categories', { 
        category: categories, 
        alert: req.query.status // e.g., 'success'
    });
});

app.get('/user/blocked',getblock)

const PORT = process.env.PORT 

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});