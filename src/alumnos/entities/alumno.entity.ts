import { Column, Table, Model, AutoIncrement, PrimaryKey, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'MV_ALUMNOS',
})
export class Alumno extends Model {
  @PrimaryKey
  @AutoIncrement
  @Column(DataType.INTEGER)
  declare id: number;

  @Column
  declare alumno_nombres: string;

  @Column
  declare alumno_apellidop: string;

  @Column
  declare alumno_apellidom: string;

  @Column
  declare alumno_nombre_completo: string;

  @Column
  declare alumno_curso: number;

  @Column
  declare alumno_uid: string;

  @Column
  declare alumno_tipo: string;

  @Column
  declare alumno_cinturon: string;

  @Column
  declare alumno_telefono: string;

  @Column
  declare alumno_ecorreo: string;

  @Column
  declare alumno_fecha_ingreso: string;

  @Column
  declare alumno_fecha_pago: string;

  @Column
  declare alumno_vigente: number;

  @Column
  declare alumno_codigo_apoderado: string;

  @Column
  declare nombre_completo: string;

  @Column(DataType.INTEGER)
  declare is_apo: number;


  @Column(DataType.DATEONLY)
  declare fecha_cumpleanos: string;
}

