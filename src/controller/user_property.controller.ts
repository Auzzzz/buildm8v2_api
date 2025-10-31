import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
import * as z from "zod";
// Note: Temporarily using Request instead of AuthenticatedRequest due to JWT service import issue
// import JWTService, { AuthenticatedRequest } from "../services/JWT";

const prisma = new PrismaClient();

// Validation schema for adding user property
const addPropertySchema = z.object({
  property_address: z.string().min(1, "Property address is required").optional(),
  property_suburb: z.string().min(1, "Suburb is required"),
  property_state: z.string().min(1, "State is required"),
  property_postcode: z.string().min(1, "Postcode is required"),
  property_type: z.enum([
    "House", "Apartment", "Unit", "Townhouse", "Villa", "Duplex", 
    "Penthouse", "Studio", "Farm", "Warehouse", "Commercial", 
    "Industrial", "Store", "Other"
  ]),
  property_nickname: z.string().optional(),
  property_use: z.enum([
    "Commercial", "Industrial", "Agricultural", "MixedUse", "Other",
    "OwnerOccupied", "Rental", "Holiday"
  ]).default("OwnerOccupied"), // Set default value
  property_is_primary: z.boolean().optional().default(false),
  user_id: z.string().uuid().optional() // For now, allow user_id in body until JWT is working
});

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
      error: 'Server error #UP01', 
      message: error instanceof Error ? error.message : 'Unknown error #UP01' 
    });
  }
}

async function addUserProperty(req: Request, res: Response, next: NextFunction) {
  try {
    // For now, get user ID from request body or use placeholder
    // TODO: Replace with JWT authentication when JWT service is working
    const userId = req.body.user_id || "af79a0bc-64c5-4830-912b-56f8c91b05de";

	console.log("Adding property for user ID:", req.body);


    // Validate the request body
    const validationResult = addPropertySchema.safeParse(req.body);
    
    if (!validationResult.success) {
      return res.status(400).json({
        error: 'Validation failed',
        message: 'Invalid property data provided',
        details: validationResult.error.errors
      });
    }

    const validatedData = validationResult.data;

    // Check if this will be the user's first property (make it primary automatically)
    const existingProperties = await prisma.user_property.findMany({
      where: { user_id: userId }
    });

    const shouldBePrimary = existingProperties.length === 0 || validatedData.property_is_primary;

    // If setting as primary, update any existing primary property
    if (shouldBePrimary) {
      await prisma.user_property.updateMany({
        where: { 
          user_id: userId,
          property_is_primary: true 
        },
        data: { property_is_primary: false }
      });
    }

    // Create the new property
    const createData: any = {
      user_id: userId,
      property_address: validatedData.property_address,
      property_suburb: validatedData.property_suburb,
      property_state: validatedData.property_state,
      property_postcode: validatedData.property_postcode,
      property_type: validatedData.property_type,
      property_nickname: validatedData.property_nickname,
      property_is_primary: shouldBePrimary,
      property_use: validatedData.property_use || 'OwnerOccupied' // Provide default value
    };

    const newProperty = await prisma.user_property.create({
      data: createData
    });

    res.status(201).json({
      success: true,
      message: 'Property added successfully',
      property: newProperty
    });

  } catch (error) {
    console.error('Error adding user property:', error);
    res.status(500).json({ 
      error: 'Server error #UP02', 
      message: error instanceof Error ? error.message : 'Unknown error #UP02' 
    });
  }
}

export default {
  getUserProperties,
  addUserProperty
}
