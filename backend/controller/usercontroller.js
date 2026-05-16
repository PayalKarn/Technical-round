import userModel from "../model/userSchema.js"
import bcrypt from 'bcrypt'
export const signup = async (req, res) => {
    try {

        const findEmail = await userModel.findOne({ email: req.body.email })

        if (findEmail) {
            return res.json({
                status: 400,
                success: false,
                message: "Email already exist",
                body: {}
            })
        }

        else {
            const passwordhash = await bcrypt.hash(req.body.password, 10)

            const user = await userModel.create({ ...req.body, password: passwordhash })

            return res.json({
                status: 200,
                success: true,
                message: "signup successfull",
                body: user
            })
        }
    } catch (error) {
        console.log("signup errror", error)
    }
}


export const login = async (req, res) => {
    try {
        const findEmail = await userModel.findOne({ email: req.body.email })

        if (!findEmail) {
            return res.json({
                status: 400,
                success: false,
                message: "Email does not exist",
                body: {}
            })
        }
        else {
            const passwordMatch = await bcrypt.compare(req.body.password, findEmail.password)

            if (!passwordMatch) {
                return res.json({
                    status: 400,
                    success: false,
                    message: "email and password is incorrect",
                    body: {}
                })
            }
            else {
                return res.json({
                    status: 200,
                    success: true,
                    message: "user login successfull",
                    body: findEmail
                })
            }
        }
    } catch (error) {
        console.log("login error", error)
    }
}


export const findUserById = async (req, res) => {
    try {

        const { id } = req.query

        console.log(id, "id")

        const user = await userModel.findById(id)

        console.log(user, "user")

        if (!user) {
            return res.json({
                status: 400,
                success: false,
                message: "user not found",
                body: {}
            })
        }

        return res.json({
            status: 200,
            success: true,
            message: "Fetched user Data",
            body: user
        })

    } catch (error) {
        console.log(error)
    }
}