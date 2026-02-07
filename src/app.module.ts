import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { dataBaseConfig } from './DB/dataBaseConfig';
import { TipoUsuarioModule } from './tipo_usuario/tipo_usuario.module';
import { UsuarioModule } from './usuario/usuario.module';
import { TipoAlumnoModule } from './tipo_alumno/tipo_alumno.module';
import { AlumnosModule } from './alumnos/alumnos.module';
import { TipoCinturonModule } from './tipo_cinturon/tipo_cinturon.module';
import { ApoderadosModule } from './apoderados/apoderados.module';
import { TipoPlanPagoModule } from './tipo_plan_pago/tipo_plan_pago.module';
import { TipoClaseModule } from './tipo_clase/tipo_clase.module';

@Module({
  imports: [
    SequelizeModule.forRoot(dataBaseConfig),
    TipoUsuarioModule,
    UsuarioModule,
    TipoAlumnoModule,
    AlumnosModule,
    TipoCinturonModule,
    ApoderadosModule,
    TipoPlanPagoModule,
    TipoClaseModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
