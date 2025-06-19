import express from 'express'
import cors from "cors";
import {appDataSource} from "./config/dataSource";
import {AuthRoute} from "./routes/auth.route";

const app = express()
const PORT = 8000

appDataSource.initialize()
    .then(() => {
        console.log('Database connection established')
    })
    .catch((error) => {
        console.error('Error connecting to the database', error)
    })

app.use(cors())
app.use(express.json())

const authRouter=new AuthRoute()

app.use('/auth', authRouter.router)
app.listen(PORT, () => {
    console.log(`Server running at http://127.0.0.1:${PORT}`);
})

