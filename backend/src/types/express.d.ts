declare global {
  namespace Express {
    interface Request {
      authUserId?: string;
      authUser?: { id: string; username: string; email: string };
    }
  }
}

export {};
