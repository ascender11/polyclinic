import { registerAs } from '@nestjs/config';

import { validateConfig } from '@/shared/utils/config-validation.util';

import { JwtConfigSchema } from './jwt.config.schema';

export default registerAs('jwt', () => {
  const config = {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN,
  };

  return validateConfig('JWT', config, JwtConfigSchema);
});
