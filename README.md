# n8n-connect-nest.js (Cello Square n8n Integration API)

Cello Square 업무 자동화를 위한 n8n 연동 NestJS API 서버입니다.

## 시작하기

```bash
# 패키지 설치
npm install

# 개발 서버 실행 (watch mode)
npm run start:dev

# 프로덕션 빌드
npm run build
npm run start:prod
```

## API 문서

서버 실행 후 아래 URL에서 Swagger UI를 확인할 수 있습니다:

```
http://localhost:3000/api/docs
```

## API 엔드포인트

### Common (공통코드)

| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/common/codes` | 공통 코드 목록 조회 |
| GET | `/api/common/codes/:codeGroup` | 특정 코드 그룹 조회 |

### Forwarding (포워딩/선적)

| Method | Endpoint | 설명 |
|--------|----------|------|
| GET | `/api/forwarding/shipments` | 선적 목록 조회 |
| GET | `/api/forwarding/shipments/:id` | 선적 상세 조회 |

## n8n 연동 방법

1. n8n 워크플로우에서 **HTTP Request** 노드 추가
2. Method: `GET`
3. URL: `http://<서버주소>:3000/api/forwarding/shipments`
4. 필요 시 Query Parameters 추가
5. 응답 데이터를 후속 노드에서 활용

## 응답 포맷

```json
{
  "success": true,
  "data": { ... },
  "message": "조회 성공",
  "timestamp": "2026-02-10T22:00:00.000Z"
}
```

## 프로젝트 구조

```
src/
├── main.ts                    # 앱 부트스트랩 + Swagger 설정
├── app.module.ts              # 루트 모듈
├── common/                    # Common 업무 모듈
│   ├── common.module.ts
│   ├── common.controller.ts
│   ├── common.service.ts
│   └── dto/
├── forwarding/                # Forwarding 업무 모듈
│   ├── forwarding.module.ts
│   ├── forwarding.controller.ts
│   ├── forwarding.service.ts
│   └── dto/
└── shared/                    # 공통 유틸
    ├── shared.module.ts
    ├── filters/
    ├── interceptors/
    └── interfaces/
```