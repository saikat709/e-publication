import { DataTypes, Model } from "sequelize";
import sequelize from "../config/database";


const pushSubscriptionFormat = {
    endpoint: '.....',
    keys: {
      auth: '.....',
      p256dh: '.....'
    }
};

class PushSubscription extends Model{
    public id!: number;
    public endpoint!: string;
    public auth!: string;
    public p256dh!: string;
};
    
PushSubscription.init({
    id: {
        type: DataTypes.INTEGER,   // must be INTEGER
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    endpoint: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    auth: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    p256dh: {
        type: DataTypes.STRING,
        allowNull: false,
    },
}, {
    sequelize,
    tableName: 'push_subscription',
    timestamps: true,
});

export default PushSubscription;

//  or, sequalize.init({ })