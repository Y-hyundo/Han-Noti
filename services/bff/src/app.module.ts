// services/bff/src/app.module.ts
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { join } from 'path';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'), // 스키마 자동 생성
      playground: true, // 개발용 플레이그라운드 활성화
    }),
  ],
  controllers: [],
  providers: [], // 여기에 GraphQL Resolver 추가 예정
})
export class AppModule {}