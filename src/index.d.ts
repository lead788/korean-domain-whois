export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface WhoisDomainInput {
	/** 조회할 대상입니다. 다음 중 하나를 보냅니다.· 도메인: `example.com`, `example.co.kr`, `예시.한국` (`https://`·경로 없이)· IPv4 주소: `168.126.63.1`· 국내 IPv6 주소, 국내 AS번호: `AS9318`처럼 AS를 붙여서 */
	address: string;
}
/** WHOIS 조회 */
export function whoisDomain(input: WhoisDomainInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ResolveDomainInput {
	/** 조회할 도메인입니다. 예: `apick.app`, `www.example.co.kr`. `https://`·경로·포트·끝의 점은 빼고 호스트 이름만 보냅니다. 맨 앞 마디는 3자 이상이어야 하고, 그 뒤 마디(`.co`, `.kr` 등)는 영문자만 쓸 수 있습니다. 한글 도메인은 받지 않습니다. */
	domain: string;
}
/** 도메인으로 IP 조회 */
export function resolveDomain(input: ResolveDomainInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ReverseIpInput {
	/** 조회할 IPv4 주소입니다. 예: `168.126.63.1`. IPv6와 도메인은 받지 않습니다. 도메인만 알면 먼저 도메인으로 IP 조회로 IP를 얻으세요. */
	ip: string;
}
/** IP로 도메인 조회 */
export function reverseIp(input: ReverseIpInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetIpHistoryInput {
	/** 이력을 조회할 등록 도메인입니다. 예: `apick.app`, `example.co.kr`. `https://`·경로는 빼고 보내며, 맨 앞 마디는 3자 이상이어야 합니다. 한글 도메인은 받지 않습니다. */
	domain: string;
}
/** IP 변경 이력 조회 */
export function getIpHistory(input: GetIpHistoryInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	whoisDomain(input: WhoisDomainInput, options?: ApickOptions): Promise<ApickResponse>;
	resolveDomain(input: ResolveDomainInput, options?: ApickOptions): Promise<ApickResponse>;
	reverseIp(input: ReverseIpInput, options?: ApickOptions): Promise<ApickResponse>;
	getIpHistory(input: GetIpHistoryInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof whoisDomain;
export default main;
