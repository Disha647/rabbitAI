/**
 * @swagger
 * /api/analyze:
 *   post:
 *     summary: Upload sales CSV and generate AI summary
 *     description: Upload a CSV file and email to receive AI generated sales insights.
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Summary generated and email sent
 */

const express = require("express")
const multer = require("multer")
const parseCSV = require("../utils/csvParser")
const generateSummary = require("../services/aiService")
const sendEmail = require("../services/emailService")

const router = express.Router()

const upload = multer({ dest: "uploads/" })

router.post("/analyze", upload.single("file"), async (req, res) => {

    try {

        const email = req.body.email
        const filePath = req.file.path

        const data = await parseCSV(filePath)

        const summary = await generateSummary(data)

        await sendEmail(email, summary)

        res.json({
            message: "Summary sent to email",
            summary: summary
        })

    } catch (error) {

    console.error("ERROR:", error)

    res.status(500).json({
        error: error.message
    })

}

})

module.exports = router