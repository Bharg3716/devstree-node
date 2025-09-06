import Joi from "joi";

export const updateProfileSchema = Joi.object({
  name: Joi.string().min(2).required(),
  password: Joi.string().min(6).optional(), // optional so user can update email only
});
