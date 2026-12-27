//Define the Model for Hotel

import { CreationOptional, DATE, InferAttributes, InferCreationAttributes ,Model } from "sequelize";
import sequelize from "./sequelize";

//This tell typescript compiler what are all the properties the class Hotel has
class Hotel extends Model<InferAttributes<Hotel>,InferCreationAttributes<Hotel>>{
    declare id : CreationOptional<number>;
    declare name:string;
    declare address:string;
    declare location:string;
    declare rating:number;
    declare ratingCount:number;
    declare createdAt:CreationOptional<Date>;
    declare updatedAt:CreationOptional<Date>
};

// How this class connect with hotel table 
// we map it manually
// We define which property map with hich column
// This is for typescript layer 
Hotel.init({
    id:{
        type:"INTEGER",
        autoIncrement:true,
        primaryKey:true
    },
    name:{
        type:"STRING",
        allowNull:false
    },
    location:{
        type:"STRING",
        allowNull:false
    }, 
    address:{
        type:"STRING",
        allowNull:false
    },
    createdAt:{
        type:"DATE",
        defaultValue: new DATE()
    },
    updatedAt:{
        type:"DATE",
        defaultValue:new Date()
    },
    rating:{
        type:"INTEGER",
        defaultValue:null
    },
    ratingCount:{
        type:"INTEGER",
        defaultValue:null
    }
},{
    tableName:"hotels",
    sequelize:sequelize,
    underscored:true, // createdAt -> created_at
    timestamps:true
});

export default Hotel