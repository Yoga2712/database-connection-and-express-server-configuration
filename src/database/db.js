import mongoose from "mongoose";

const DBConnect = async () =>{
try {
    await mongoose.connect("mongodb+srv://yogaarun:2025@cluster0.mw7vmkb.mongodb.net/tempDB" , {
        useNewIparser:true,

        useUnifiedTopology:true,
    })

    console.log("DB connected sucessfulyy!!")
} catch (error) {
    console.log(error)
    
}
}
export default DBConnect;