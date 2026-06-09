import jwt from "jsonwebtoken";

interface AccessTokenPayload {
  id: string;
  role: string;
}

interface RefreshTokenPayload {
  id: string;
}

export const generateAccessToken = (payload: AccessTokenPayload) => {
  return jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET as string, {
    expiresIn: "30m",
  });
};

export const generateRefreshToken = (payload: RefreshTokenPayload) => {
  return jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET as string, {
    expiresIn: "7d",
  });
};

// export const verifyAccessToken = (token: string) => {
//   return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET!);
// };

// export const verifyRefreshToken = (token: string) => {
//   return jwt.verify(token, process.env.REFRESH_TOKEN_SECRET!);
// };
