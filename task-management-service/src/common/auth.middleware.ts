import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  async use(req: any, res: any, next: () => void) {
    const token = req.headers['authorization'];
    if (!token) throw new UnauthorizedException('Token required');

    try {
      const result = await axios.get(
        `${process.env.USER_SERVICE_URL}/auth/verify`,
        { headers: { authorization: token } },
      );

      req.user = result.data; // Save the verified user payload
    } catch {
      throw new UnauthorizedException('Invalid token');
    }

    next();
  }
}
