import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
import * as z from "zod";

import { motto_zod } from "../models/auth.model";

const { Fusionclient } = require("../services/fusionAuth");
const prisma = new PrismaClient();

const fusionRetrieveUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.query.userId as string;
    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    // Get user from FusionAuth
    const FusionUser = await Fusionclient.retrieveUser(userId);
    console.log("verify", FusionUser);

    // Get user from database
    const dbUser = await prisma.user.findUnique({
      where: { id: userId },
    });

    res.status(200).json({
      message: "FusionAuth connection successful",
      User: FusionUser,
      Data: dbUser,
    });
  } catch (err) {
    console.error("Error connecting to FusionAuth:", err);
    res
      .status(500)
      .json({ message: "Error connecting to FusionAuth", error: err });
  }
};

const updateUserMotto = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.query.userId as string;
    const { motto } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    // Validate input using Zod
    const parsedData = motto_zod.parse({ motto });

    // Update motto in the database
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { motto: parsedData.motto },
    });

    res
      .status(200)
      .json({ message: "Motto updated successfully", user: updatedUser });
  } catch (err) {
    console.error("Error updating motto:", err);
    res.status(500).json({ message: "Error updating motto", error: err });
  }
};

const updateFusionUserData = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = req.query.userId as string;
    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    const update = await Fusionclient.patchUser(
      "8f046431-d740-4cce-afb5-338dafacc00b",
      {
        user: {
          data: {
            motto: "This is a test motto",
          }
        },
      }
    );
    console.log("update", update);

    res.status(200).json({ message: "FusionAuth user data updated", update });
  } catch (err) {
    console.error("Error updating FusionAuth user data:", err);
    res.status(500).json({ message: "Error ", error: err });
  }
};

export { fusionRetrieveUser, updateUserMotto, updateFusionUserData };
