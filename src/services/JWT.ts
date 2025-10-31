// import jwt from 'jsonwebtoken';
// import { Request, Response, NextFunction } from 'express';

// // Define the structure of your JWT payload
// export interface JWTPayload {
//   sub: string;           // Subject (user ID in FusionAuth)
//   aud: string;           // Audience (application ID)
//   exp: number;           // Expiration time
//   iat: number;           // Issued at time
//   iss: string;           // Issuer
//   roles?: string[];      // User roles
//   email?: string;        // User email
//   [key: string]: any;    // Additional claims
// }

// // Extended Request interface to include user data
// export interface AuthenticatedRequest extends Request {
//   user?: JWTPayload;
//   userId?: string;
// }

// export class JWTService {
//   private static readonly FA_PUBLIC_KEY = process.env.FA_KEY;
//   private static readonly FA_URL = process.env.FA_URL;
//   private static readonly FA_PUB_KEY = process.env.FA_PUB_KEY;

//   static async test(request: { headers: { authorization: any; }; }): Promise<void> {
//     console.log("Test function called with token:", request.headers.authorization);

//   }

//   /**
//    * Verify JWT token and extract payload
//    * @param token - The JWT token to verify
//    * @returns Promise<JWTPayload> - The decoded payload
//    */
//   static async verifyToken(request: { headers: { authorization: any; }; }): Promise<JWTPayload> {
//     try {
//       if (!this.FA_PUBLIC_KEY) {
//         throw new Error('FusionAuth public key not configured');
//       }

//       // Remove 'Bearer ' prefix if present
//       const cleanToken = request.headers.authorization.replace(/^Bearer\s+/, '');
//       console.log("clean token:", cleanToken);
//       // Convert the PEM public key for verification
//       const publicKey = `-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAvyTrbJSZDhfo+iCyaoW2
// O1eVFjSSzUy8IqaIUr3egqMfSs4rQMh3hhQiDHzTK9ygwaVAgvEbULVn9yaQ2bou
// HQ90eH7wZjZacaaNTqKEkBPr1C6TWAz48NWoxuTMgDkA3SM8pkz3nBNdvrROhjmf
// Co70+54LbHsajEmupimw2V/kE719NxB0knM7Kd/WZoHkxDAlSHiHieEIGdX02jmV
// 97Gtcg99ZbVf3asNOamc8oSMirufv2YvE9a+uzNH8WthaDaUC9SrBmlwJ0WydGCQ
// EswrG/DfD8KGZtDzn0EclrZKowW9NKI/mhhqQQMzy7DWJW7ZwoAvgD61ZkVh79Gk
// xwIDAQAB\n-----END PUBLIC KEY-----`;
      
//       // Verify and decode the token
//       const decoded = jwt.verify(cleanToken, publicKey, {
//         algorithms: ['RS256'], // FusionAuth uses RS256
//         issuer: this.FA_URL,   // Verify the issuer
//       }) as JWTPayload;

//       // Additional time validation (belt and suspenders approach)
//       const currentTime = Math.floor(Date.now() / 1000);
//       if (decoded.exp && decoded.exp < currentTime) {
//         throw new Error('Token has expired');
//       }

//       return decoded;
//     } catch (error) {
//       if (error instanceof jwt.JsonWebTokenError) {
//         throw new Error(`Invalid token: ${error.message}`);
//       }
//       if (error instanceof jwt.TokenExpiredError) {
//         throw new Error('Token has expired');
//       }
//       if (error instanceof jwt.NotBeforeError) {
//         throw new Error('Token not active yet');
//       }
//       throw error;
//     }
//   }

//   /**
//    * Extract user ID from JWT token
//    * @param token - The JWT token
//    * @returns Promise<string> - The user ID
//    */
//   static async getUserIdFromToken(request: { headers: { authorization: any; }; }): Promise<string> {
//     try {
//       const payload = await this.verifyToken(request.headers.authorization);
      
//       if (!payload.sub) {
//         throw new Error('Token does not contain user ID (sub claim)');
//       }

//       return payload.sub;
//     } catch (error) {
//       throw new Error(`Failed to extract user ID: ${error instanceof Error ? error.message : 'Unknown error'}`);
//     }
//   }

//   /**
//    * Middleware to authenticate requests and extract user information
//    * @param req - Express request object
//    * @param res - Express response object  
//    * @param next - Express next function
//    */
//   static async authenticateToken(
//     req: AuthenticatedRequest, 
//     res: Response, 
//     next: NextFunction
//   ): Promise<void> {
//     try {
//       // Get token from Authorization header
//       const authHeader = req.headers.authorization;
      
//       if (!authHeader) {
//         res.status(401).json({ 
//           error: 'Access denied', 
//           message: 'No authorization header provided' 
//         });
//         return;
//       }

//       // Extract token (support both "Bearer token" and just "token")
//       const token = authHeader.startsWith('Bearer ') 
//         ? authHeader.slice(7) 
//         : authHeader;

//       if (!token) {
//         res.status(401).json({ 
//           error: 'Access denied', 
//           message: 'No token provided' 
//         });
//         return;
//       }

//       // Verify token and extract payload
//       const payload = await this.verifyToken(token);
      
//       // Attach user info to request object
//       req.user = payload;
//       req.userId = payload.sub;

//       next();
//     } catch (error) {
//       res.status(401).json({ 
//         error: 'Invalid token', 
//         message: error instanceof Error ? error.message : 'Unknown authentication error'
//       });
//     }
//   }

//   /**
//    * Optional middleware for routes that can work with or without authentication
//    * @param req - Express request object
//    * @param res - Express response object  
//    * @param next - Express next function
//    */
//   static async optionalAuth(
//     req: AuthenticatedRequest, 
//     res: Response, 
//     next: NextFunction
//   ): Promise<void> {
//     try {
//       const authHeader = req.headers.authorization;
      
//       if (authHeader) {
//         const token = authHeader.startsWith('Bearer ') 
//           ? authHeader.slice(7) 
//           : authHeader;

//         if (token) {
//           try {
//             const payload = await this.verifyToken(token);
//             req.user = payload;
//             req.userId = payload.sub;
//           } catch (error) {
//             // Silently ignore auth errors for optional auth
//             console.warn('Optional auth failed:', error);
//           }
//         }
//       }

//       next();
//     } catch (error) {
//       // For optional auth, we don't return errors, just continue without user
//       next();
//     }
//   }

//   /**
//    * Get user information from request (for use in route handlers)
//    * @param req - Authenticated request object
//    * @returns Object with user ID and full payload
//    */
//   static getUserFromRequest(req: AuthenticatedRequest): { userId: string; user: JWTPayload } | null {
//     if (!req.user || !req.userId) {
//       return null;
//     }

//     return {
//       userId: req.userId,
//       user: req.user
//     };
//   }

//   /**
//    * Check if user has specific role
//    * @param req - Authenticated request object
//    * @param requiredRole - Role to check for
//    * @returns boolean
//    */
//   static hasRole(req: AuthenticatedRequest, requiredRole: string): boolean {
//     if (!req.user?.roles) {
//       return false;
//     }

//     return req.user.roles.includes(requiredRole);
//   }

//   /**
//    * Middleware to require specific role
//    * @param requiredRole - Role required to access the route
//    */
//   static requireRole(requiredRole: string) {
//     return (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
//       if (!this.hasRole(req, requiredRole)) {
//         res.status(403).json({ 
//           error: 'Insufficient permissions', 
//           message: `Required role: ${requiredRole}` 
//         });
//         return;
//       }
//       next();
//     };
//   }
// }

// export default JWTService;