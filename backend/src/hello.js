import express from 'express'

const app = express()

app.get('/', (req, res) => {
  res.send('Hello from Express!')
})

app.listen(3000)
console.info('express server running on http://localhost:3000')
