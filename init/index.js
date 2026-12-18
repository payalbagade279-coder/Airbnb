const mongoose  = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";


async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});

    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "6b054d7b273dc50fd61dda70"
    }));

    await Listing.insertMany(initData.data);

    console.log("data was initialized");
};

main()
    .then(() => {
        console.log("connection db is successful");
        return initDB();
    })
    .catch((err) => {
        console.log(err);
    });
