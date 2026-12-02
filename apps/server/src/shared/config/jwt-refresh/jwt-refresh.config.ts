import { registerAs } from '@nestjs/config';

import { validateConfig } from '@/shared/utils/config-validation.util';

import { JwtRefreshConfigSchema } from './jwt-refresh.config.schema';

export default registerAs('jwtRefresh', () => {
  const config = {
    secret: process.env.REFRESH_JWT_SECRET,
    expiresIn: process.env.REFRESH_JWT_EXPIRES_IN,
  };

  return validateConfig('Refresh JWT', config, JwtRefreshConfigSchema);
});
