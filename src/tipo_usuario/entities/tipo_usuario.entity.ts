import { Column, Table, Model, AutoIncrement, PrimaryKey, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'MA_TIPO_USUARIO',
})
export class TipoUsuario extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column
  declare uid: string;

  @Column
  declare tipo: string;
}

