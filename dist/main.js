"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
const response_interceptor_1 = require("./shared/interceptors/response.interceptor");
const http_exception_filter_1 = require("./shared/filters/http-exception.filter");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.enableCors();
    app.useGlobalInterceptors(new response_interceptor_1.ResponseInterceptor());
    app.useGlobalFilters(new http_exception_filter_1.HttpExceptionFilter());
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Cello Square - n8n Integration API')
        .setDescription(`## 개요
Cello Square 업무 자동화를 위한 n8n 연동 API입니다.

## 업무 도메인
- **Common**: 공통 코드 조회 (국가코드, 운송수단, INCOTERMS 등)
- **Forwarding**: 포워딩/선적 정보 조회

## n8n 연동 방법
1. n8n 워크플로우에서 **HTTP Request** 노드 추가
2. Method: \`GET\`
3. URL: \`http://<서버주소>:3000/api/{domain}/{resource}\`
4. 필요 시 Query Parameters 추가
5. 응답 데이터를 후속 노드에서 활용

## 응답 포맷
모든 API는 아래 형식으로 응답합니다:
\`\`\`json
{
  "success": true,
  "data": { ... },
  "message": "조회 성공",
  "timestamp": "2026-02-10T22:00:00.000Z"
}
\`\`\``)
        .setVersion('1.0')
        .addTag('Common - 공통코드', '공통 코드 관리 API')
        .addTag('Forwarding - 포워딩/선적', '포워딩 선적 정보 API')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('api/docs', app, document);
    const port = process.env.PORT || 3000;
    await app.listen(port);
    console.log(`
╔═══════════════════════════════════════════════════════╗
║       Cello Square - n8n Integration API Server       ║
╠═══════════════════════════════════════════════════════╣
║                                                       ║
║  🚀 Server running on: http://localhost:${port}          ║
║  📖 Swagger UI:         http://localhost:${port}/api/docs ║
║                                                       ║
║  API Endpoints:                                       ║
║  ├─ GET /api/common/codes                             ║
║  ├─ GET /api/common/codes/:codeGroup                  ║
║  ├─ GET /api/forwarding/shipments                     ║
║  └─ GET /api/forwarding/shipments/:id                 ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
  `);
}
bootstrap();
//# sourceMappingURL=main.js.map