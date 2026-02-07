import { Column, Table, Model, PrimaryKey, AutoIncrement, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'MV_USUARIO',
})
export class Usuario extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column
  declare uid: string;

  @Column
  declare usuario: string;

  @Column
  declare password: string;

  @Column
  declare tipo: string;

  @Column
  declare version: number;
}

