import mongoose from 'mongoose'

export async function initDatabase() {
    const DATABASE_URL = process.env.DATABASE_URL

    try {
        await mongoose.connect(DATABASE_URL)
        console.log('Successfully connected to MongoDB!')
    } catch (error) {
        console.error('MongoDB connection failed:', error)
        throw error
    }
}