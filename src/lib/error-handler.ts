// Centralized error handling for production
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number = 500, isOperational: boolean = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;

    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 400);
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = 'Resource not found') {
    super(message, 404);
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = 'Unauthorized') {
    super(message, 401);
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Forbidden') {
    super(message, 403);
  }
}

// Error logging for production
export function logError(error: Error, context?: any) {
  if (process.env.NODE_ENV === 'production') {
    // In production, you would send to a logging service like Sentry
    console.error('Error:', {
      message: error.message,
      stack: error.stack,
      context,
      timestamp: new Date().toISOString(),
    });
  } else {
    // In development, log to console
    console.error('Error:', error);
    if (context) {
      console.error('Context:', context);
    }
  }
}

// Global error handler
export function handleError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof Error) {
    logError(error);
    return new AppError(error.message, 500, false);
  }

  logError(new Error('Unknown error'), { originalError: error });
  return new AppError('Internal server error', 500, false);
}

// API error response formatter
export function formatErrorResponse(error: AppError) {
  return {
    error: {
      message: error.message,
      statusCode: error.statusCode,
      ...(process.env.NODE_ENV === 'development' && {
        stack: error.stack,
      }),
    },
  };
}


