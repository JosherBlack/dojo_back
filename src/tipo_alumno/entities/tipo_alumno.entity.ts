import { Column, Table, Model, AutoIncrement, PrimaryKey, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'ma_tipo_alumno',
})
export class TipoAlumno extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column
  declare uid: string;

  @Column
  declare tipo_alumno: string;
}

