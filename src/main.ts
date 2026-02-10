import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { ResponseInterceptor } from './shared/interceptors/response.interceptor';
import { HttpExceptionFilter } from './shared/filters/http-exception.filter';

async function bootstrap() {
    const app = await NestFactory.create(AppModule);

    // CORS 활성화 (n8n에서 호출 시 필요)
    app.enableCors();

    // 글로벌 인터셉터 (통일된 응답 포맷)
    app.useGlobalInterceptors(new ResponseInterceptor());

    // 글로벌 예외 필터 (통일된 에러 포맷)
    app.useGlobalFilters(new HttpExceptionFilter());

    // Swagger 설정
    const config = new DocumentBuilder()
        .setTitle('Cello Square - n8n Integration API')
        .setDescription(
            `## 개요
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
\`\`\``,
        )
        .setVersion('1.0')
        .addTag('Common - 공통코드', '공통 코드 관리 API')
        .addTag('Forwarding - 포워딩/선적', '포워딩 선적 정보 API')
        .build();

    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api/docs', app, document);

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
