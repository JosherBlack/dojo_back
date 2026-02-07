import { Column, Table, Model, AutoIncrement, PrimaryKey, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'MA_TIPO_CINTURON',
})
export class TipoCinturon extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column
  declare tipo_cinturon_uid: string;

  @Column
  declare tipo_cinturon_color: string;

  @Column
  declare tipo_cinturon_tip: number;
}
