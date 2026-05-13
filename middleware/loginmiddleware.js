import { LocalStorage } from "node-localstorage";
const localStorage = new LocalStorage('./scratch');

export function isLogin(req, res, next) {
    const userToken = localStorage.getItem('useridtoken');
    console.log(userToken,"sssss")
    if (userToken) {
        console.log("User logged in");
        next();
    } else {
        console.log("User not logged in");
        res.redirect("/login");
    }
}
