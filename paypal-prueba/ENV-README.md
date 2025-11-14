# Uso del archivo .env

Este repositorio incluye un archivo de plantilla `.env` en la raíz. Copia o edita ese archivo para añadir tus credenciales locales.

Ejemplo de variables incluidas:

- NODE_ENV=development
- PORT=3000
- PAYPAL_CLIENT_ID=your-paypal-client-id
- PAYPAL_CLIENT_SECRET=your-paypal-client-secret
- PAYPAL_MODE=sandbox
- DATABASE_URL=postgres://user:password@localhost:5432/dbname

Buenas prácticas:

- Nunca subas tus secretos al repositorio. `.gitignore` ya está configurado para ignorar archivos `.env`.
- Usa variables diferentes para desarrollo y producción.

Cómo cargar las variables en NestJS:

1. Instalar ConfigModule (si no está instalado):

   npm install @nestjs/config

2. En `app.module.ts` importa y configura `ConfigModule` al inicio:

```ts
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    // ...otros módulos
  ],
})
export class AppModule {}
```

3. Usar variables en servicios/controladores:

```ts
import { ConfigService } from '@nestjs/config';

constructor(private configService: ConfigService) {
  const port = this.configService.get<number>('PORT');
}
```

Cómo correr la app localmente (PowerShell):

```powershell
# Asegúrate de tener las dependencias instaladas
npm install
# Correr en modo desarrollo
npm run start:dev
```