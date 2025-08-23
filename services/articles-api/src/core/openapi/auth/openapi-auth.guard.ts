import { AuthGuard } from '@nestjs/passport';

export const openApiAuthGuard = AuthGuard('basic');
