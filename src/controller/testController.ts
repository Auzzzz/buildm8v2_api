import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
// import JWTService from "../services/JWT";
const { Fusionclient } = require("../services/fusionAuth")

const prisma = new PrismaClient();

function helloWorld(req: Request, res: Response, next: NextFunction) {
    res.send('Hello World');
}

function fusionTest(req: Request, res: Response, next: NextFunction) {
    Fusionclient.retrieveUserByEmail("ck423.200@gmail.com").then((response: any) => {
        console.log("response", response);
        res.send(response);
    });

}

function fusionValidateToken(req: Request, res: Response, next: NextFunction) {
    Fusionclient.validateJWT(req.headers.token).then((response: any) => {
        console.log(response);
        res.send(response);
      }).catch((err: any) => {
        console.log(err);
        res.send(err);
      })
}

// async function exerciseTest(req: Request, res: Response, next: NextFunction) {
//     try {

//         await prisma.exercises.findMany().then((response: any) => {
//             console.log(response);
//             return res.status(200).send(response);
//         }).catch((err: any) => {
//             console.log(err);
//             return res.status(500).send({ msg: "Error getting exercises", error: err });
//         });

//     } catch (error) {
//         console.error(error);
//         return res
//             .status(500)
//             .send({ msg: "Error creating exercise", error: error });
//     }
// }

function webhook(req: Request, res: Response, next: NextFunction) {
    console.log("Temp endpoint hit");
            return res.status(200).send({ msg: "Hi" });
}



function getme(req: Request, res: Response, next: NextFunction) {
    console.log("Getme endpoint hit");

    // const user = JWTService.getUserFromRequest(req);

    // if (!user) {
    //     return res.status(401).send({ msg: "Not authenticated" });
    // }

    // return res.status(200).send({ msg: "You are authenticated", userId: user.userId, user: user.user });
    return res.status(200).send({ msg: "Hi" });
}
export default {helloWorld, fusionTest, fusionValidateToken, webhook, getme}