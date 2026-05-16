require('dotenv').config();
const mongoose = require('mongoose');
const cities = require('./cities');
const { places, descriptors } = require('./seedHelpers');
const Listing = require('../models/listing');
const User = require('../models/user');

const dbUrl = process.env.MONGO_URI;

async function connectDB() {
    if (dbUrl) {
        await mongoose.connect(dbUrl);
        console.log("Connected to MongoDB Atlas.");
    } else {
        console.log("MONGO_URI not provided, defaulting to in-memory testing server.");
        const { MongoMemoryServer } = require('mongodb-memory-server');
        const mongoServer = await MongoMemoryServer.create();
        const memoryUrl = mongoServer.getUri();
        await mongoose.connect(memoryUrl);
        console.log("Connected to in-memory MongoDB.");
    }
}

const sample = array => array[Math.floor(Math.random() * array.length)];

const seedDB = async () => {
    await connectDB();
    await Listing.deleteMany({});
    
    
    let owner = await User.findOne({ username: 'admin' });
    if (!owner) {
        owner = new User({ email: 'admin@test.com', username: 'admin' });
        await User.register(owner, 'admin123');
    }

    for (let i = 0; i < 20; i++) {
        const randomCity = Math.floor(Math.random() * cities.length);
        const price = Math.floor(Math.random() * 200) + 50;
        const listing = new Listing({
            owner: owner._id,
            location: `${cities[randomCity].city}, ${cities[randomCity].state}`,
            title: `${sample(descriptors)} ${sample(places)}`,
            description: 'A beautiful place for a perfect vacation. Come and enjoy the scenic views and relaxing atmosphere. This home features modern amenities and a cozy interior.',
            price,
            country: 'USA',
            geometry: {
                type: "Point",
                coordinates: [
                    cities[randomCity].city === 'New York' ? -74.0060 : -118.2437,
                    cities[randomCity].city === 'New York' ? 40.7128 : 34.0522
                ]
            },
            image: {
                url: 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60',
                filename: 'unsplash_img'
            }
        })
        await listing.save();
    }
}

seedDB().then(() => {
    mongoose.connection.close();
    console.log("Database seeded successfully.");
});
