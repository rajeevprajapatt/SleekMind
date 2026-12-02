import User from "../models/user.js";
import * as userService from "../services/user_services.js";
import { validationResult } from "express-validator";
import redisClient from "../services/redis_service.js";
import { sendMail } from "../services/mailService.js";
import mails from "../mailTemp.js"

export const createUserController = async (req, res) => {

    const isProduction = process.env.NODE_ENV === 'production';
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() })
    }
    try {
        const user = await userService.createUser(req.body);

        const token = await user.generateJwt();
        // Remove password from the response
        delete user._doc.password;

        try{
            await sendMail({
                email: req.body.email,
                emailSubject: 'Welcome to SleekMind! 🚀',
                mailBody: mails.register(req.body.name),
        });
        } catch (error) {
            console.error("Error sending signup email: ", error);
        }

        res.cookie('accessToken', token, {
            httpOnly: true,
            secure: isProduction,
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
            sameSite: isProduction ? 'None' : 'Lax',
            path: '/'
        })

        return res.status(200).json({ user });
    } catch (error) {
        res.status(400).send("User already exists");
    }
}

export const loginUserController = async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array() });
    }

    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({ error: "Invalid credential" });
        }

        const isMatch = await user.isValidPassword(password);
        if (!isMatch) {
            return res.status(401).json({ error: "Invalid Password" });
        }

        const token = await user.generateJwt();
        const isProduction = process.env.NODE_ENV === "production";
        delete user._doc.password; // Remove password from the response

        try{
            await sendMail({
                email,
                emailSubject: 'Welcome back to SleekReview! 🚀',
                mailBody: mails.login(user.name),
            })
        }
        catch(error){
            console.error("Error sending login email: ", error);
        }

        res.cookie('accessToken', token, {
            httpOnly: true,
            secure: isProduction, // Set to true in production
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
            sameSite: isProduction ? 'None' : 'Lax', // Use 'None' for cross-site cookies in production
            path: '/'
        })

        return res.status(200).json({ user, token });
    } catch (error) {
        res.status(400).send(error.message);
    }
}

export const profileUserController = async (req, res) => {
    try {
        const user = await User.findOne({ email: req.user.email });
        res.status(200).json({ user });
    } catch (error) {
        res.status(400).send({ error: "User not found" });
    }
}

export const logoutUserController = async (req, res) => {
    try {
        const token = req.cookies?.accessToken;

        res.clearCookie('accessToken', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', // Set to true in production
            sameSite: process.env.NODE_ENV === 'production' ? 'None' : 'Lax', // Use 'None' for cross-site cookies in production
            path: '/'
        });

        await redisClient.set(token, 'logout', 'EX', 60 * 60 * 24);
        res.status(200).send({ message: "Logout successful" });
    } catch (error) {
        console.log(error);
        res.status(400).send({ error: "Logout failed" });
    }
}

export const authMe = async (req, res) => {
    const user = await User.findOne({ email: req.user.email })
        .select("-password");

    if (!user) {
        return res.status(401).json({
            message: "User not found",
        });
    }

    res.status(200).json({ user });
}

export const getAllUsersController = async (req, res) => {
    try {
        const loggedInUser = await User.findOne({
            email: req.user.email
        })

        const allUsers = await userService.getAllUsers({ userId: loggedInUser._id });

        return res.status(200).json({
            users: allUsers
        });
    } catch (error) {
        console.log(error);
        res.status(400).send({ error: error.message })
    }
}