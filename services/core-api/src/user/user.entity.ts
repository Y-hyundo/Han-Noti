import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('users') // DB에 'users'라는 테이블 이름으로 생성됩니다.
export class User {
  @PrimaryGeneratedColumn('uuid') // 기본키(PK). 'uuid' 타입으로 자동 생성
  id: string;

  @Column({ unique: true }) // 학번
  studentId: string;

  @Column() // 해시된 비밀번호
  passwordHash: string;

  @Column({ nullable: true }) // 이름 (필수 아님)
  username?: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' }) // 생성 일시
  createdAt: Date;
}