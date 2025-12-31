const jwt = require("jsonwebtoken")
const usermodel = require("../modals/user")

const auth = async (req, res, next) => {
    try {
        const Headers = req.Header["authrization"]
        if (typeof  Headers != "undefined" ) {
            const token = Headers.split('')[1]
const user = jwt.verify(token , process.env.JWT_SECRET)
next()
        } else {
            res.status(401).json({
                msg: "token not find "
            })
        }

    } catch (error) {
        res.status(403).json({
                msg: "token expired "
            })

    }
}
module.exports = auth