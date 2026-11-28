import type { Request, Response, NextFunction } from "express";
import { ApiError } from "../utils/apiError";
import { env } from "../config/env";
import { isAdminRole, normalizeRole } from "../utils/roles";
import { createRemoteJWKSet, jwtVerify } from "jose-cjs";

export type AuthUser = {
  id: string;
  email?: string;
  name?: string;
  role?: string;
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      user?: AuthUser;
      admin?: AuthUser;
    }
  }
}

/**
 * Single source of truth for the public site origin: the API's FRONTEND_URL.
 * It is the JWT issuer, the JWKS host, and the CORS origin — they must agree
 * with the web app's NEXT_PUBLIC_SITE_URL.
 */
const clientUrl = env.FRONTEND_URL || "http://localhost:3000";

/**
 * Inside a container network the API may not be able to resolve the public
 * origin, so AUTH_JWKS_URL can point at the web service directly while the
 * issuer check keeps using the public URL.
 */
const jwksUrl = process.env.AUTH_JWKS_URL || `${clientUrl}/api/auth/jwks`;

let jwks: ReturnType<typeof createRemoteJWKSet> | null = null;

function getJwks() {
  if (!jwks) {
    jwks = createRemoteJWKSet(new URL(jwksUrl));
  }
  return jwks;
}

function readToken(req: Request): string | undefined {
  return (
    req.headers.authorization?.split(" ")[1] ||
    (req.query.token as string | undefined) ||
    req.cookies?.token ||
    req.cookies?.session_token
  );
}

async function userFromJwt(token: string): Promise<AuthUser> {
  const { payload } = await jwtVerify(token, getJwks(), {
    issuer: clientUrl,
  });

  return {
    id: payload.sub as string,
    email: payload.email as string | undefined,
    role: payload.role as string | undefined,
  };
}

async function userFromSession(token: string): Promise<AuthUser | null> {
  const mongoose = (await import("mongoose")).default;
  const db = mongoose.connection.db;
  if (!db) return null;

  const session = await db.collection("session").findOne({ token });
  if (!session) return null;

  // A stored session token is honoured only while the session is unexpired.
  const expiresAt =
    session.expiresAt instanceof Date ? session.expiresAt : new Date(session.expiresAt);
  if (!expiresAt || Number.isNaN(expiresAt.getTime()) || expiresAt.getTime() <= Date.now()) {
    return null;
  }

  const rawUserId = session.userId;
  const objectId = mongoose.Types.ObjectId.isValid(String(rawUserId))
    ? new mongoose.Types.ObjectId(String(rawUserId))
    : rawUserId;

  const user = await db.collection("user").findOne({
    $or: [{ _id: rawUserId }, { _id: objectId }],
  });
  if (!user) return null;

  return shapeFromRecord(
    { id: String(user._id), email: user.email, name: user.name },
    user,
  );
}

/**
 * The dashboard gate is the account's stored role. `role` is never user-writable
 * (Better Auth `input: false`), so the database is the source of truth: an
 * account whose stored role is admin gets admin API access regardless of the
 * email-verification flag.
 */
function shapeFromRecord(base: AuthUser, record: any): AuthUser {
  const stored = normalizeRole(record?.role) || normalizeRole(base.role);
  return {
    ...base,
    role: isAdminRole(stored) ? stored : "user",
  };
}

async function withCurrentRole(user: AuthUser): Promise<AuthUser | null> {
  try {
    const mongoose = (await import("mongoose")).default;
    const db = mongoose.connection.db;
    if (!db) return user;

    const objectId = mongoose.Types.ObjectId.isValid(user.id)
      ? new mongoose.Types.ObjectId(user.id)
      : user.id;

    const record: any = await db.collection("user").findOne({
      $or: [{ _id: user.id }, { _id: objectId }],
    } as any);

    if (!record) return user;
    return shapeFromRecord(user, record);
  } catch {
    return user;
  }
}

export async function requireAuth(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  const token = readToken(req);
  if (!token) {
    return next(new ApiError(401, "No authentication token provided"));
  }

  let user: AuthUser | null = null;
  let resolvedFromJwt = false;

  try {
    user = await userFromJwt(token);
    resolvedFromJwt = true;
  } catch {
    try {
      user = await userFromSession(token);
    } catch {
      user = null;
    }
  }

  if (user && resolvedFromJwt) {
    user = await withCurrentRole(user);
  }

  if (!user) {
    return next(new ApiError(401, "Invalid or expired token"));
  }

  req.user = user;
  req.admin = user;
  next();
}

/** Legacy alias for routes checking general user auth */
export const requireUser = requireAuth;

