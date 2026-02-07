import { Column, Table, Model, AutoIncrement, PrimaryKey, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'MV_APODERADOS',
})
export class Apoderado extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column
  declare apoderado_uid: string;

  @Column
  declare apoderado_nombres: string;

  @Column
  declare apoderado_apellidop: string;

  @Column
  declare apoderado_apellidom: string;

  @Column
  declare apoderado_ecorreo: string;

  @Column
  declare apoderado_telefono: string;

  @Column
  declare apoderado_alumno_relacionado: string;

  @Column
  declare apoderado_fecha_pago: string;

  @Column
  declare nombre_completo: string;
}


