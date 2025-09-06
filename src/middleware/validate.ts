import { Request, Response, NextFunction } from "express";
import { ObjectSchema } from "joi";

export const validate = (schema: ObjectSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body);
    if (error) {
      // Remove quotes from Joi error message
      const message = error.details[0].message.replace(/"/g, "");
      return res.status(400).json({
        status: false,
        message,
        data: null,
      });
    }
    next();
  };
};
