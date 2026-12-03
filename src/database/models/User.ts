import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../index';

interface IUserAttributes {
	id: number;
	userId: number | null;
	username: string | null;
	isSelfRegistered: boolean;
	isBlocked: boolean;
}

interface IUserCreationAttributes extends Optional<IUserAttributes, 'id' | 'isSelfRegistered' | 'isBlocked'> {}

export class User
	extends Model<IUserAttributes, IUserCreationAttributes>
	implements IUserAttributes
{
	public id!: number;
	public userId!: number | null;
	public username!: string | null;
	public isSelfRegistered!: boolean;
	public isBlocked!: boolean;
}

User.init(
	{
		id: {
			type: DataTypes.INTEGER.UNSIGNED,
			autoIncrement: true,
			primaryKey: true,
		},
		userId: {
			type: DataTypes.BIGINT,
			allowNull: true,
			unique: true,
		},
		username: {
			type: DataTypes.STRING,
			allowNull: true,
		},
		isSelfRegistered: {
			type: DataTypes.BOOLEAN,
			allowNull: false,
			defaultValue: false,
		},
		isBlocked: {
			type: DataTypes.BOOLEAN,
			allowNull: false,
			defaultValue: false,
		},
	},
	{
		sequelize,
		tableName: 'users',
		timestamps: true,
	}
);
