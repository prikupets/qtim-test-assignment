import { Module } from '@nestjs/common';
import { LoggerModule } from 'nestjs-pino';
import { ServerResponse } from 'http';

@Module({
  imports: [
    LoggerModule.forRoot({
      pinoHttp: {
        transport: {
          targets: [
            {
              target: 'pino-pretty',
              level: 'info',
              options: { colorize: true, translateTime: 'SYS:standard' },
            },
          ],
        },
        customLogLevel: (req: unknown, res: ServerResponse) => {
          if (res.statusCode >= 500) {
            return 'error';
          }

          if (res.statusCode >= 400) {
            return 'warn';
          }

          return 'info';
        },
      },
    }),
  ],
  exports: [LoggerModule],
})
export class PinoLoggerModule {}
