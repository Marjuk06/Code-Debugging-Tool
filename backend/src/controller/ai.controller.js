const aiService = require("../services/ai.service")


module.exports.getReview = async (req, res) => {


    const code = req.body.code;

    if (!code) {
        return req.statusCode(400).send("Prompt is required")
    }


    const response = await aiService(code);

    res.send(response);
}