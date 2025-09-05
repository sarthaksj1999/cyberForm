// import jwt from "jsonwebtoken";
// import { conf } from "../config/conf";

// export function authMiddleware(handler) {
//   return async (req) => {
//     const token = req.headers.authorization?.split(" ")[1];
//     if (!token) return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 401 });

//     try {
//       req.user = jwt.verify(token, conf.jwtSecret);
//       return handler(req);
//     } catch {
//       return new Response(JSON.stringify({ error: "Invalid Token" }), { status: 401 });
//     }
//   };
// }

import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import { conf } from "../config/conf.js";

export function authMiddleware(handler) {
  return async function (req) {
    try {
      const token = req.headers.get("authorization")?.split(" ")[1];

      if (!token) {
        return NextResponse.json(
          { success: false, error: "Unauthorized: No token provided" },
          { status: 401 }
        );
      }

      // Token verification function
      const decoded = jwt.verify(token, conf.jwtSecret);
      if (!decoded) {
        return NextResponse.json(
          { success: false, error: "Unauthorized: Invalid token" },
          { status: 401 }
        );
      }
      // Normalize token payload for legacy code that expects `user._id`
      const normalizedUser = {
        ...decoded,
        id: decoded.id || decoded._id || null,
        _id: decoded._id || decoded.id || null,
        email: decoded.email || null,
      };

      req.user = normalizedUser; // Inject user info into request
      return handler(req); // Call the original handler function
    } catch (error) {
      return NextResponse.json(
        { success: false, error: "Authentication failed" },
        { status: 403 }
      );
    }
  };
}
