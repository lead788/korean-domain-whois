'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	whoisDomain: { path: "/rest/whois", method: "POST" },
	resolveDomain: { path: "/rest/nslookup", method: "POST" },
	reverseIp: { path: "/rest/reverse_ip", method: "POST" },
	getIpHistory: { path: "/rest/ip_history", method: "POST" },
};

/** WHOIS 조회 */
function whoisDomain(input, options) {
	return request(OPS.whoisDomain, input, options);
}

/** 도메인으로 IP 조회 */
function resolveDomain(input, options) {
	return request(OPS.resolveDomain, input, options);
}

/** IP로 도메인 조회 */
function reverseIp(input, options) {
	return request(OPS.reverseIp, input, options);
}

/** IP 변경 이력 조회 */
function getIpHistory(input, options) {
	return request(OPS.getIpHistory, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		whoisDomain: bind(whoisDomain),
		resolveDomain: bind(resolveDomain),
		reverseIp: bind(reverseIp),
		getIpHistory: bind(getIpHistory),
	};
}

module.exports = whoisDomain;
module.exports.default = whoisDomain;
Object.assign(module.exports, { whoisDomain, resolveDomain, reverseIp, getIpHistory, createClient, ApickError });
