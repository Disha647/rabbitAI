const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")
const analyzeRoute = require("./routes/analyze")
const swaggerUi = require("swagger-ui-express")
const swaggerSpec = require("./swagger")
const helmet = require("helmet")
const rateLimit = require("express-rate-limit")

dotenv.config()

const app = express()

app.use(helmet())

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
})

app.use(limiter)

app.use(cors())
app.use(express.json())

app.use("/api", analyzeRoute)

app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

const PORT = process.env.PORT || 8000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})