import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
import * as z from "zod";
const prisma = new PrismaClient();

async function getUserProperties(req: Request, res: Response, next: NextFunction) {
  try {
    //TODO: change userID to authenticated user ID from JWT
    const userId = "af79a0bc-64c5-4830-912b-56f8c91b05de"; // Placeholder user ID

    const properties = await prisma.user_property.findMany({
        where: { user_id: userId }
    });

    res.status(200).json({ properties: properties});

  } catch (error) {
    res.status(500).json({ 
      error: 'Server error', 
      message: error instanceof Error ? error.message : 'Unknown error #UP01' 
    });
  }
}


export default {
    getUserProperties
}
