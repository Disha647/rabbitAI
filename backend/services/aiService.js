const axios = require("axios")

async function generateSummary(data){

    const prompt = `
Analyze the following sales dataset and generate a professional executive summary.

Provide:
- Total sales insights
- Top performing products
- Sales trends
- Key recommendations

Data:
${JSON.stringify(data)}
`

    try{

        const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
            contents: [
                {
                    parts: [
                        { text: prompt }
                    ]
                }
            ]
        })

        return response.data.candidates[0].content.parts[0].text

    }catch(error){

        console.error("Gemini Error:", error.response?.data || error.message)

        throw new Error("AI summary generation failed")
    }
}

module.exports = generateSummary