import { Column, Table, Model, AutoIncrement, PrimaryKey, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'MA_TIPO_PLAN_PAGO',
})
export class TipoPlanPago extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column
  declare uid: string;

  @Column
  declare nombre_plan: string;

  @Column
  declare codigo_plan: string;
}
