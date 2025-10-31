// import { Router } from 'express';
// import JWTService, { AuthenticatedRequest } from '../services/JWT';

// const router = Router();

// // Example: Protected route that requires authentication
// router.get('/profile', JWTService.authenticateToken, async (req: AuthenticatedRequest, res) => {
//   try {
//     // Get user info from the authenticated request
//     const userInfo = JWTService.getUserFromRequest(req);
    
//     if (!userInfo) {
//       return res.status(401).json({ error: 'Authentication required' });
//     }

//     const { userId, user } = userInfo;

//     // Example: Get user data from database using the extracted user ID
//     // const userData = await prisma.user.findUnique({
//     //   where: { user_fusionID: userId }
//     // });

//     res.json({
//       message: 'Profile data',
//       userId: userId,
//       email: user.email,
//       roles: user.roles,
//       // userData: userData
//     });
//   } catch (error) {
//     res.status(500).json({ 
//       error: 'Server error', 
//       message: error instanceof Error ? error.message : 'Unknown error' 
//     });
//   }
// });

// // Example: Route with optional authentication
// router.get('/public-data', JWTService.optionalAuth, async (req: AuthenticatedRequest, res) => {
//   try {
//     const userInfo = JWTService.getUserFromRequest(req);
    
//     // Return different data based on whether user is authenticated
//     if (userInfo) {
//       res.json({
//         message: 'Authenticated user data',
//         userId: userInfo.userId,
//         data: 'Private information'
//       });
//     } else {
//       res.json({
//         message: 'Public data',
//         data: 'Public information only'
//       });
//     }
//   } catch (error) {
//     res.status(500).json({ 
//       error: 'Server error', 
//       message: error instanceof Error ? error.message : 'Unknown error' 
//     });
//   }
// });

// // Example: Admin only route
// router.get('/admin', 
//   JWTService.authenticateToken,
//   JWTService.requireRole('admin'),
//   async (req: AuthenticatedRequest, res) => {
//     res.json({ message: 'Admin only data' });
//   }
// );

// // Example: Standalone function to extract user ID from any JWT
// router.post('/verify-token', async (req, res) => {
//   try {
//     const { token } = req.body;
    
//     if (!token) {
//       return res.status(400).json({ error: 'Token required' });
//     }

//     // Extract user ID from token
//     const userId = await JWTService.getUserIdFromToken(token);
    
//     res.json({ 
//       valid: true, 
//       userId: userId,
//       message: 'Token is valid'
//     });
//   } catch (error) {
//     res.status(401).json({ 
//       valid: false,
//       error: 'Invalid token', 
//       message: error instanceof Error ? error.message : 'Unknown error' 
//     });
//   }
// });

// export default router;