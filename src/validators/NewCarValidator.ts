import * as Joi from 'joi'

export const newCarValidator = Joi.object({
    brand: Joi.string().pattern(/^[a-zA-Zа-яА-яёЁіІїЇєЄҐґ]{1,20}$/),
    price: Joi.number().integer().min(0).max(1000000),
    year: Joi.number().integer().min(1990).max(2025),
})


