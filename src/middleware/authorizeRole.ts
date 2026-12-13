import type { Request, Response, NextFunction } from "express";

const authorizeRole = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized access"
      });
    }


    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "User is not authorized to perform this action"
      });
    }

    next();
  };
};

export default authorizeRole;
