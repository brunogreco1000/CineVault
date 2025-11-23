import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { MovieModule } from './movie/movie.module';
import { AuthModule } from './auth/auth.module';
import { UserActivityModule } from './user-activity/user-activity.module';

@Module({
  imports: [
    PrismaModule,
    MovieModule,
    AuthModule,
    UserActivityModule,
  ],
})
export class AppModule {}
