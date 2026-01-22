import express, { type Request, type Response } from "express"
import { prisma } from "../lib/prisma.js";

const app = express();
app.use(express.json());

app.post("/user", async (req: Request, res: Response)=>{
    try{
        const user = await prisma.user.create({
        data: {
            email: "abc@gmail.com",
            name: "Kuamr Brij"
        }
    })
    return res.status(200).json({
        user,
        msg: "user created successfully.."
    })
    }
    catch(e){
        console.log(e);
        return res.status(500).json({
            msg: "Internal server error!!"
        })
    }
})

app.listen(3000);
