import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";
import { BOOK_TYPES } from "../utils/constants";

class Book extends Model{
    public id!: number;
    public title!: string;
    public price!: number;
    public description!: string;
    public type!: string;
    public totalCopies?: number;

    public author!: number;
}

Book.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            allowNull: false
        },
        title: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.STRING,
            allowNull: false
        },
        price: {
            type: DataTypes.NUMBER,
            allowNull: false
        },
        type: {
            type: DataTypes.ENUM(...BOOK_TYPES),
        }
    }, 
    {
        sequelize,
        tableName: "books",
        timestamps: true,
    }
);


export default Book;