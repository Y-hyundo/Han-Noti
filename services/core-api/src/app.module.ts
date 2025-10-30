// services/core-api/src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user/user.entity'; // 1. User 엔티티를 import

@Module({
  imports: [
    // 1. TypeOrmModule.forRoot()를 추가합니다.
    TypeOrmModule.forRoot({
      type: 'postgres', // DB 종류
      host: 'localhost', // Docker가 실행 중인 PC
      port: 5432, // docker-compose.yml에 설정한 포트
      username: 'admin', // docker-compose.yml에 설정한 유저
      password: 'password', // docker-compose.yml에 설정한 비번
      database: 'hannoti_db', // docker-compose.yml에 설정한 DB 이름

      entities: [User], // 3. 나중에 엔티티(모델)를 추가할 곳
      synchronize: true, // 중요: 개발용 설정. true로 하면 엔티티에 맞게 DB 테이블을 자동 생성/수정
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}