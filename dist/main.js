"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const http_exception_filter_1 = require("./_common/exceptions/http.exception.filter");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.setGlobalPrefix('api');
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        exceptionFactory: (errors) => {
            const findFirstError = (errs) => {
                for (const err of errs) {
                    if (err.constraints) {
                        return Object.values(err.constraints)[0];
                    }
                    if (err.children && err.children.length) {
                        const childError = findFirstError(err.children);
                        if (childError) {
                            return childError;
                        }
                    }
                }
                return undefined;
            };
            const firstError = findFirstError(errors) || 'Validation failed';
            return new common_1.BadRequestException(firstError);
        }
    }));
    app.useGlobalFilters(new http_exception_filter_1.HttpExceptionFilter());
    const config = new swagger_1.DocumentBuilder()
        .setTitle('School Manager API')
        .setDescription('API documentation – School Management System')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('docs', app, document);
    const PORT = process.env.PORT || 3000;
    await app.listen(PORT);
    console.log(`Application is running on: http://localhost:${PORT}/api`);
    console.log(`Swagger UI available at: http://localhost:${PORT}/docs`);
}
bootstrap();
//# sourceMappingURL=main.js.map