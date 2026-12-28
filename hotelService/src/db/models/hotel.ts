//Define the Model for Hotel

import { CreationOptional, DataTypes, InferAttributes, InferCreationAttributes ,Model } from "sequelize";
import sequelize from "./sequelize";

//This tell typescript compiler what are all the properties the class Hotel has
class Hotel extends Model<InferAttributes<Hotel>,InferCreationAttributes<Hotel>>{
    declare id : CreationOptional<number>;
    declare name:string;
    declare address:string;
    declare location:string;
    declare rating?:number;
    declare ratingCount?:number;
    declare createdAt:CreationOptional<Date>;
    declare updatedAt:CreationOptional<Date>;
    declare deletedAt:CreationOptional<Date | null>;
};

// How this class connect with hotel table 
// we map it manually
// We define which property map with hich column
// This is for typescript layer 
Hotel.init({
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    location:{
        type:DataTypes.STRING,
        allowNull:false
    }, 
    address:{
        type:DataTypes.STRING,
        allowNull:false
    },
    createdAt:{
        type:DataTypes.DATE,
        defaultValue: new Date()
    },
    updatedAt:{
        type:DataTypes.DATE,
        defaultValue:new Date()
    },
    deletedAt:{
        type:DataTypes.DATE,
        defaultValue:null,
        allowNull:true
    },
    rating:{
        type:DataTypes.INTEGER,
        defaultValue:null
    },
    ratingCount:{
        type:DataTypes.INTEGER,
        defaultValue:null
    }
},{
    tableName:"hotels",
    sequelize:sequelize,
    underscored:true, // createdAt -> created_at
    timestamps:true
});

export default Hotel