const mongoose=require('mongoose')
const initData =require('./data.js')
const Listing=require("../Models/listing.js")

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/Wanderlust")
}

main()
    .then(()=>{
        console.log("conected to DB Successfully")
})
    .catch((err)=>{
        console.log(err)
});


const initDB=async()=>{
    await Listing.deleteMany({})
    initData.data=initData.data.map((obj)=>({...obj,owner:"68b2ad090af19baadfd2571d"}))
    await Listing.insertMany(initData.data)
    console.log("data was initialized");
}

initDB();