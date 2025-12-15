import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response } from 'express';
import { createProxyMiddleware, fixRequestBody } from 'http-proxy-middleware';
import { ConfigService } from '@nestjs/config';

// helper to create a proxy with body fix for JSON POSTs
function createProxy(target: string, pathRewrite?: Record<string, string>) {
  return createProxyMiddleware({
    target,
    changeOrigin: true,
    preserveHeaderKeyCase: true,
    pathRewrite,
    logger: console,
    on: {
      proxyReq: (proxyReq, req, res) => {
        // Use originalUrl for the path
        const originalUrl = (req as any).originalUrl || req.url;
        console.log('Proxying request to:', target + originalUrl);

        // Update the path to use originalUrl
        if (originalUrl && originalUrl !== req.url) {
          proxyReq.path = originalUrl;
        }

        // fix body for POST/PUT when body-parser already ran in Nest
        fixRequestBody(proxyReq, req as any);
      },
      error: (err, req, res) => {
        console.error('Proxy error:', err?.message || err);
        try {
          const serverRes = res as any;
          if (serverRes.writeHead) {
            serverRes.writeHead(502, { 'Content-Type': 'application/json' });
            serverRes.end(
              JSON.stringify({ error: 'Bad gateway', details: err?.message }),
            );
          }
        } catch (e) {
          console.log('error in createProxyMiddleware', e);
        }
      },
    },
  });
}

@Injectable()
export class ProxyMiddleware implements NestMiddleware {
  private userProxy;
  private taskProxy;

  constructor(private config: ConfigService) {
    const userUrl =
      this.config.get<string>('userServiceUrl') || 'http://localhost:8080';
    const taskUrl =
      this.config.get<string>('taskServiceUrl') || 'http://localhost:3002';

    // optional pathRewrite: remove prefix before forwarding if you like.
    // Here we forward /users/* -> /users/* (no rewrite)
    this.userProxy = createProxy(userUrl);
    this.taskProxy = createProxy(taskUrl);
  }

  use(req: Request, res: Response, next: (err?: any) => void) {
    //const path = req.path || '';
    const path = (req as any).originalUrl || req.url || req.path || '';

    // Route rules (simple)
    if (path.startsWith('/auth') || path.startsWith('/users')) {
      console.log('used auth/users proxy');
      // forward to user-auth-service
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call
      return this.userProxy(req, res, next);
    }

    if (path.startsWith('/tasks')) {
      // forward to task-management-service
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call
      return this.taskProxy(req, res, next);
    }

    // allow other internal endpoints (health) to proceed
    return next();
  }
}
