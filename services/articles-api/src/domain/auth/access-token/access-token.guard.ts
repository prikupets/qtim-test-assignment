import { AuthGuard } from '@nestjs/passport';
import { ACCESS_TOKEN_STRATEGY_NAME } from './access-token.constants';

export const AccessTokenGuard = AuthGuard(ACCESS_TOKEN_STRATEGY_NAME);
