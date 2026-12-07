# korean-domain-whois — 도메인 WHOIS·IP 조회 (Domain WHOIS and IP lookup)

[![npm](https://img.shields.io/npm/v/korean-domain-whois.svg)](https://www.npmjs.com/package/korean-domain-whois) [![license](https://img.shields.io/npm/l/korean-domain-whois.svg)](LICENSE)

**도메인 WHOIS, 도메인↔IP 조회와 IP 변경 이력을 제공하는 Node.js 라이브러리.** Domain WHOIS, domain-to-IP and reverse IP lookup with IP history.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois) · [개발가이드](https://apick.app/dev_guide/whois?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-domain-whois
```

```js
const { whoisDomain } = require('korean-domain-whois');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await whoisDomain({ address: 'sample-address' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await whoisDomain({ address: 'sample-address' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**WHOIS 조회** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/whois/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"address":"sample-address"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/whois \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"address":"sample-address"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [WHOIS 조회 개발가이드](https://apick.app/dev_guide/whois?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-domain-whois` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-domain-whois').whoisDomain({'address':'sample-address'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { whoisDomain } = require('korean-domain-whois');

const result = await whoisDomain({ address: 'sample-address' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `whoisDomain()` | WHOIS 조회 | 100P |
| `resolveDomain()` | 도메인으로 IP 조회 | 10P |
| `reverseIp()` | IP로 도메인 조회 | 100P |
| `getIpHistory()` | IP 변경 이력 조회 | 100P |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `whoisDomain(input, options?)` — WHOIS 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `address` | string | 필수 | 조회할 대상입니다. 다음 중 하나를 보냅니다.· 도메인: `example.com`, `example.co.kr`, `예시.한국` (`https://`·경로 없이)· IPv4 주소: `168.126.63.1`· 국내 IPv6 주소, 국내 AS번호: `AS9318`처럼 AS를 붙여서 |

### `resolveDomain(input, options?)` — 도메인으로 IP 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `domain` | string | 필수 | 조회할 도메인입니다. 예: `apick.app`, `www.example.co.kr`. `https://`·경로·포트·끝의 점은 빼고 호스트 이름만 보냅니다. 맨 앞 마디는 3자 이상이어야 하고, 그 뒤 마디(`.co`, `.kr` 등)는 영문자만 쓸 수 있습니다. 한글 도메인은 받지 않습니다. |

### `reverseIp(input, options?)` — IP로 도메인 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `ip` | string | 필수 | 조회할 IPv4 주소입니다. 예: `168.126.63.1`. IPv6와 도메인은 받지 않습니다. 도메인만 알면 먼저 도메인으로 IP 조회로 IP를 얻으세요. |

### `getIpHistory(input, options?)` — IP 변경 이력 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `domain` | string | 필수 | 이력을 조회할 등록 도메인입니다. 예: `apick.app`, `example.co.kr`. `https://`·경로는 빼고 보내며, 맨 앞 마디는 3자 이상이어야 합니다. 한글 도메인은 받지 않습니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떤 함수를 먼저 쓰나요?**

도메인 정보를 보려면 `whoisDomain`, 도메인의 IP는 `resolveDomain`, IP에서 도메인을 찾으려면 `reverseIp`를 호출합니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-ip-intel | [npm](https://www.npmjs.com/package/korean-ip-intel) | [GitHub](https://github.com/lead788/korean-ip-intel) |
| korean-url-screenshot | [npm](https://www.npmjs.com/package/korean-url-screenshot) | [GitHub](https://github.com/lead788/korean-url-screenshot) |

## 링크

- [개발가이드](https://apick.app/dev_guide/whois?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-domain-whois)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
