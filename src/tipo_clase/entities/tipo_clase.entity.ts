import { Column, Table, Model, AutoIncrement, PrimaryKey, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'MA_TIPO_CLASE',
})
export class TipoClase extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column
  declare uid: string;

  @Column
  declare nombre_tipo_clase: string;
}
