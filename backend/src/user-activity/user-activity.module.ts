import { Module } from "@nestjs/common";
import { UserActivityService } from "./user-activity.service";
import { UserActivityController } from "./user-activity.controller";
import { PrismaModule } from "../prisma/prisma.module"; // mejor usar el módulo
import { AuthModule } from "../auth/auth.module"; // contiene JwtModule

@Module({
  imports: [PrismaModule, AuthModule], // <- ahora JwtService está disponible
  controllers: [UserActivityController],
  providers: [UserActivityService],
  exports: [UserActivityService],
})
export class UserActivityModule {}
