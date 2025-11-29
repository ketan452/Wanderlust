const Joi = require('joi');

const listingSchema = Joi.object({
    listing : Joi.object({
        title : Joi.string().required(),
        description : Joi.string().required(),
        location : Joi.string().required(),
        country : Joi.string().required(),
        price : Joi.number().required().min(0),
        // Allow image to be submitted as either a string (legacy) or an object { url, filename }
        image : Joi.alternatives().try(
            Joi.string().allow('', null),
            Joi.object({
                url: Joi.string().allow('', null),
                filename: Joi.string().allow('', null)
            }).unknown(true)
        ),
}).required()
});

const reviewSchema = Joi.object({
    review : Joi.object({
        rating : Joi.number().required().min(1).max(5),
        comment : Joi.string().required(),
    }).required()
});
module.exports = {listingSchema, reviewSchema};