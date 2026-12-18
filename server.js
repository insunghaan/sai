// server.js - Minimal production HTTP server for Google Cloud Run
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { Firestore } = require('@google-cloud/firestore');
const welcome = require('./server/welcome');
const { parseSurvey } = require('./server/survey');

const PORT = parseInt(process.env.PORT, 10) || 8080;
const HOST = '0.0.0.0';
const PUBLIC_DIR = __dirname;
const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || 'ubeeslab';
const db = new Firestore({ projectId: PROJECT_ID });

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8'
};

// Clean SVG favicon for SAI
const FAVICON_SVG = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">` +
  `<rect width="32" height="32" rx="8" fill="#1b1c1e"/>` +
  `<text x="16" y="21" font-size="14" font-family="-apple-system,sans-serif" font-weight="700" fill="#f5f5f7" text-anchor="middle">SㅅI</text>` +
  `</svg>`,
  'utf-8'
);

let cachedToken = null;
let tokenExpiry = 0;

async function getAccessToken() {
  const now = Date.now();
  if (cachedToken && now < tokenExpiry - 60000) {
    return cachedToken;
  }

  // 1. Production (Cloud Run metadata server)
  try {
    const metaRes = await fetch('http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token', {
      headers: { 'Metadata-Flavor': 'Google' },
      signal: AbortSignal.timeout(1000)
    });
    if (metaRes.ok) {
      const data = await metaRes.json();
      cachedToken = data.access_token;
      tokenExpiry = now + (data.expires_in * 1000);
      return cachedToken;
    }
  } catch (_) {}

  // 2. Local development fallback (gcloud CLI)
  try {
    const { execSync } = require('node:child_process');
    const token = execSync('gcloud auth print-access-token', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (token) {
      cachedToken = token;
      tokenExpiry = now + (30 * 60 * 1000);
      return cachedToken;
    }
  } catch (_) {}

  throw new Error('Unable to acquire Google Cloud access token');
}

const IPV4_PATTERN =
  /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
const IPV6_PATTERN =
  /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;

function isValidIp(ip) {
  return typeof ip === 'string' && (IPV4_PATTERN.test(ip) || IPV6_PATTERN.test(ip));
}

function isPrivateIp(ip) {
  if (ip === '127.0.0.1' || ip === '::1' || ip === 'localhost') return true;
  if (ip.startsWith('10.') || ip.startsWith('192.168.')) return true;
  if (ip.startsWith('172.')) {
    const parts = ip.split('.');
    const second = parseInt(parts[1], 10);
    if (!Number.isNaN(second) && second >= 16 && second <= 31) return true;
  }
  return false;
}

function extractClientIp(req) {
  const forwardedFor = req.headers['x-forwarded-for'];
  if (forwardedFor) {
    const firstIp = forwardedFor.split(',')[0]?.trim();
    if (firstIp && isValidIp(firstIp)) return firstIp;
  }
  const realIp = req.headers['x-real-ip'];
  if (realIp && isValidIp(realIp.trim())) return realIp.trim();
  const cfIp = req.headers['cf-connecting-ip'];
  if (cfIp && isValidIp(cfIp.trim())) return cfIp.trim();
  return null;
}

async function resolveGeoLocation(req, clientHint = {}) {
  const clientIp = extractClientIp(req);
  const clientTimezone = clientHint.timezone?.trim() || null;
  const clientLanguage = clientHint.language?.trim() || req.headers['accept-language']?.split(',')[0]?.trim() || null;

  const fallbackGeo = {
    country_code: null,
    country: null,
    region: null,
    city: null,
    timezone: clientTimezone,
    client_timezone: clientTimezone,
    client_language: clientLanguage,
  };

  if (!clientIp || isPrivateIp(clientIp)) {
    return fallbackGeo;
  }

  try {
    const res = await fetch(`https://ipwho.is/${encodeURIComponent(clientIp)}`, {
      signal: AbortSignal.timeout(clientHint.timeoutMs || 1500),
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'SAI-Waitlist-Geo/1.0',
      },
    });

    if (!res.ok) return fallbackGeo;

    const data = await res.json();
    if (data && data.success === true) {
      return {
        country_code: data.country_code || null,
        country: data.country || null,
        region: data.region || null,
        city: data.city || null,
        timezone: data.timezone?.id || clientTimezone,
        client_timezone: clientTimezone,
        client_language: clientLanguage,
      };
    }
  } catch (err) {
    // Graceful fallback on lookup timeout or network failure
  }

  return fallbackGeo;
}

// Country-only cache; no IP addresses are written to logs or persistent storage.
const localeCountryCache = new Map();
async function lookupLocaleCountry(req) {
  const ip = extractClientIp(req);
  if (!ip || isPrivateIp(ip)) return null;
  const cached = localeCountryCache.get(ip);
  if (cached && cached.expires > Date.now()) return cached.country;
  const geo = await resolveGeoLocation(req, { timeoutMs: 800 });
  if (localeCountryCache.size >= 2000) localeCountryCache.delete(localeCountryCache.keys().next().value);
  localeCountryCache.set(ip, { country: geo.country_code, expires: Date.now() + (geo.country_code ? 900000 : 30000) });
  return geo.country_code;
}

const FEATURE_LABELS = {
  ko: {
    checkin: '아침 체크인 & 컨디션 공유',
    calendar: '우리의 리듬 캘린더',
    care: '내가 챙길게',
    pulse: '심박이 빛으로 닿는 순간',
    breathe: '같은 속도로 쉬는 24초',
    walk: '각자의 걸음, 하나의 길',
    garden: '잘 잔 날, 함께 피어나',
    date: '함께한 순간',
    rhythm: '우리 둘 다 편한 시간',
    cycle: '생리 주기 예상 & 선택 공유',
    chat: '둘만의 대화'
  },
  ja: {
    checkin: '朝のチェックイン＆体調共有',
    calendar: 'ふたりのリズムカレンダー',
    care: '私がするね',
    pulse: '心拍が光で届く瞬間',
    breathe: '同じペースで休む24秒',
    walk: 'それぞれの歩み、ひとつの道',
    garden: '眠れた日に、一緒に咲く',
    date: 'ふたりの瞬間',
    rhythm: 'ふたりとも都合のいい時間',
    cycle: '生理周期の予測＆選択共有',
    chat: 'ふたりのトーク'
  }
};

const BUDGET_LABELS = {
  ko: {
    undecided: '아직 잘 모르겠어요',
    low: '월 5,000원 미만',
    mid: '월 5,000~10,000원',
    high: '월 10,000원 이상'
  },
  ja: {
    undecided: 'まだわからない',
    low: '月500円未満',
    mid: '月500〜1,000円',
    high: '月1,000円以上'
  }
};

const COUNTRY_LABELS = {
  ko: {
    KR: '한국',
    JP: '일본',
    other: '그 외',
    OTHER: '그 외'
  },
  ja: {
    KR: '韓国',
    JP: '日本',
    other: 'その他',
    OTHER: 'その他'
  }
};

async function saveWaitlistEntry(collection, email, data) {
  const country = data.country || null;
  const feature = data.feature || '';
  const budget = data.budget || '';
  const countryLabel = data.country_label || COUNTRY_LABELS[data.language]?.[country] || country;
  const featureLabel = data.feature_label || FEATURE_LABELS[data.language]?.[feature] || feature;
  const budgetLabel = data.budget_label || BUDGET_LABELS[data.language]?.[budget] || budget;
  return welcome.saveSignup(db, collection, email, {
    ...data, country, feature, budget,
    country_label: countryLabel, feature_label: featureLabel, budget_label: budgetLabel,
    dropdown_selections: { ...(data.gender_label ? { gender: data.gender_label } : {}), country: countryLabel, feature: featureLabel, budget: budgetLabel, ring_color: data.ring_color_label || null, age_group: data.age_group || null, subscription_plan: data.subscription_plan || null }
  });
}

async function sendSlackWaitlistNotification(params) {
  const webhookUrl = process.env.SLACK_WAITLIST_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return false;
  }

  const geo = params.geo_location || {};
  const locationParts = [];
  if (geo.city) locationParts.push(geo.city);
  if (geo.region && geo.region !== geo.city) locationParts.push(geo.region);
  if (geo.country) locationParts.push(geo.country);
  const locationStr = locationParts.length > 0 ? locationParts.join(', ') : '위치 미상';
  const tzStr = geo.timezone || geo.client_timezone || '미상';

  const isJp = params.market === 'JP';
  const flag = isJp ? '🇯🇵 JP' : '🇰🇷 KR';
  const statusBadge = params.alreadyExisted ? '*(기존 신청자 정보 업데이트)*' : '*(신규 사전신청)*';
  const headerText = isJp
    ? `✨ [SAI ${flag}] 新しい事前登録が届きました！`
    : `✨ [SAI ${flag}] 새로운 사전신청이 접수되었습니다!`;

  const details = [
    `• *이메일:* \`${params.email}\` ${statusBadge}`,
    `• *성별:* ${params.gender_label || '미기재 (이전 신청 양식)'}`,
    `• *마켓 / 언어:* ${flag} (${params.language || 'ko'})`,
    ...(params.age_group ? [`• *연령:* ${params.age_group}`, `• *선호 구독 상품:* ${params.subscription_plan === 'premium' ? '프리미엄' : '베이직'}`] : [`• *거주 국가:* ${params.country_label || params.country || '미선택'}`]),
    `• *기대 기능:* ${params.feature_label || params.feature || '미선택'}`,
    `• *선호 반지 색상:* ${params.ring_color_label || params.ring_color || '미응답 (이전 신청 양식)'}`,
    ...(!params.age_group ? [`• *구독 희망 예산:* ${params.budget_label || params.budget || '미선택'}`] : []),
    `• *접속 위치:* ${locationStr}`,
    `• *타임존:* ${tzStr}`,
    params.utm_campaign ? `• *캠페인 (UTM):* \`${params.utm_campaign}\`` : null,
    params.utm_source ? `• *유입 경로 (UTM):* ${params.utm_source}${params.utm_medium ? ` / ${params.utm_medium}` : ''}` : null,
    params.utm_content ? `• *광고 소재 (UTM):* \`${params.utm_content}\`` : null,
    params.utm_term ? `• *타겟 키워드 (UTM):* \`${params.utm_term}\`` : null,
    `• *접수 일시:* ${new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })} (KST)`,
  ].filter(Boolean).join('\n');

  const payload = {
    text: `[SAI ${flag}] 새로운 사전신청: ${params.email} (${locationStr})`,
    blocks: [
      {
        type: 'header',
        text: {
          type: 'plain_text',
          text: headerText,
          emoji: true,
        },
      },
      {
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: details,
        },
      },
    ],
  };

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(2500),
    });

    if (!res.ok) {
      console.warn(`[SAI Slack Notification] Webhook returned HTTP ${res.status}: ${res.statusText}`);
      return false;
    }
    return true;
  } catch (err) {
    console.warn(`[SAI Slack Notification] Failed to deliver Slack message: ${err.message}`);
    return false;
  }
}

const server = http.createServer(async (req, res) => {
  let pathname;
  try {
    const parsed = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    pathname = decodeURIComponent(parsed.pathname);
  } catch (err) {
    res.statusCode = 400;
    res.end('Bad Request');
    return;
  }

  // Health check endpoint
  if (pathname === '/_health' || pathname === '/health') {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('OK');
    return;
  }

  // Authenticated retry endpoint: processes queued jobs, never historical signups.
  if (pathname === '/api/waitlist/welcome-retry') {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (!welcome.authorized(req.headers.authorization)) {
      res.statusCode = 401; res.end(JSON.stringify({ error: 'Unauthorized' })); return;
    }
    if (req.method !== 'POST') {
      res.statusCode = 405; res.setHeader('Allow', 'POST'); res.end(JSON.stringify({ error: 'Method Not Allowed' })); return;
    }
    welcome.dispatchPending(db).then(counts => {
      res.statusCode = 200; res.end(JSON.stringify({ counts }));
    }).catch(() => {
      console.error('SAI welcome retry failed');
      res.statusCode = 500; res.end(JSON.stringify({ error: 'Retry failed' }));
    });
    return;
  }

  // Waitlist API endpoint
  if (pathname === '/api/waitlist') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
      res.statusCode = 204;
      res.end();
      return;
    }
    if (req.method !== 'POST') {
      res.statusCode = 405;
      res.setHeader('Allow', 'POST, OPTIONS');
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ error: 'Method Not Allowed' }));
      return;
    }

    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 100 * 1024) {
        req.destroy();
      }
    });

    req.on('end', async () => {
      try {
        const data = JSON.parse(body || '{}');
        const email = typeof data.email === 'string' ? data.email.trim().toLowerCase() : '';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email) || email.length > 254) {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ error: 'Valid email is required' }));
          return;
        }

        // Validate consent
        if (!data.consent || data.consent_version !== '2026-09-17') {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ error: 'Consent is required' }));
          return;
        }

        // Routing is strictly determined by the active SAI experience / language
        const language = (typeof data.language === 'string' && data.language.trim().toLowerCase() === 'ja')
          ? 'ja'
          : ((typeof data.locale === 'string' && data.locale.trim().toLowerCase() === 'ja') ? 'ja' : 'ko');
        const market = language === 'ja' ? 'JP' : 'KR';
        const targetCollection = language === 'ja' ? 'sai_waitlist_jp' : 'sai_waitlist_kr';

        let survey;
        try { survey = parseSurvey(data); }
        catch (error) {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ error: error.message }));
          return;
        }
        // Residence is only stored when explicitly provided by legacy forms.
        const country = typeof data.country === 'string' ? data.country.trim().toUpperCase() : null;
        const feature = typeof data.feature === 'string' ? data.feature.trim() : '';
        const budget = typeof data.budget === 'string' ? data.budget.trim() : '';

        const geoLocation = await resolveGeoLocation(req, {
          timezone: typeof data.client_timezone === 'string' ? data.client_timezone : undefined,
          language: typeof data.client_language === 'string' ? data.client_language : undefined
        });

        const docData = {
          ...survey,
          market,
          language,
          country,
          country_label: typeof data.country_label === 'string' ? data.country_label.trim() : undefined,
          feature,
          feature_label: typeof data.feature_label === 'string' ? data.feature_label.trim() : undefined,
          budget,
          budget_label: typeof data.budget_label === 'string' ? data.budget_label.trim() : undefined,
          geo_location: geoLocation,
          source: 'sai_landing',
          showcase_email: data.showcase_email === true,
          welcome_request: data.showcase_email === undefined && data.welcome_request === 'signup-and-invite-v1'
            ? data.welcome_request : undefined,
          consent_version: '2026-09-17',
          utm_source: typeof data.utm_source === 'string' ? data.utm_source.trim() : undefined,
          utm_medium: typeof data.utm_medium === 'string' ? data.utm_medium.trim() : undefined,
          utm_campaign: typeof data.utm_campaign === 'string' ? data.utm_campaign.trim() : undefined,
          utm_content: typeof data.utm_content === 'string' ? data.utm_content.trim() : undefined,
          utm_term: typeof data.utm_term === 'string' ? data.utm_term.trim() : undefined
        };

        const saveResult = await saveWaitlistEntry(targetCollection, email, docData);

        // Await the initial send: Cloud Run may suspend CPU after the response.
        // Signup is already durable; a mail error must not undo a successful signup.
        if (saveResult.queued) {
          try { await welcome.dispatchWelcome(db, saveResult.welcomeId); }
          catch { console.error('SAI welcome dispatch failed; inspect outbox'); }
        }

        // Finish the bounded webhook request before Cloud Run can suspend CPU.
        const slackDelivered = await sendSlackWaitlistNotification({
          email,
          market,
          language,
          gender: docData.gender,
          gender_label: docData.gender_label,
          age_group: docData.age_group,
          subscription_plan: docData.subscription_plan,
          ring_color: docData.ring_color,
          ring_color_label: docData.ring_color_label,
          country: docData.country,
          country_label: COUNTRY_LABELS[language]?.[docData.country] || docData.country,
          feature: docData.feature,
          feature_label: docData.feature_label || FEATURE_LABELS[language]?.[docData.feature] || docData.feature,
          budget: docData.budget,
          budget_label: BUDGET_LABELS[language]?.[docData.budget] || docData.budget,
          geo_location: geoLocation,
          utm_source: docData.utm_source,
          utm_medium: docData.utm_medium,
          utm_campaign: docData.utm_campaign,
          utm_content: docData.utm_content,
          utm_term: docData.utm_term,
          alreadyExisted: saveResult.alreadyExisted,
          createdAt: saveResult.createdAt
        }).catch(err => {
          console.warn('[SAI Slack Notification] Unhandled error:', err.message);
          return false;
        });
        console.info(JSON.stringify({ event: 'sai_signup_integrations', language, welcome_queued: saveResult.queued, slack_delivered: slackDelivered, survey_version: docData.survey_version || 'legacy' }));

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ success: true, collection: targetCollection }));
      } catch (err) {
        console.error('Waitlist submission error:', err);
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ error: 'Internal Server Error' }));
      }
    });
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET, HEAD');
    res.end('Method Not Allowed');
    return;
  }

  // Preserve old landing pages while making teaser5 the canonical home page.
  const legacyMatch = pathname.match(/^\/teaser([1-4])(?:\.html|\/)?$/);
  const oldRoot = ['/teaser.html', '/teaser', '/teaser-v9.html'];
  let redirectTo;
  const pageUrl = new URL(req.url, 'http://localhost');
  const languagePages = ['/', '/index.html', '/ja', '/ja/', '/ja/index.html', '/ko', '/ko/', '/kr', '/kr/'];
  if (languagePages.includes(pathname)) {
    // The public site has one Korean landing page. Keep old links working.
    if (pathname !== '/' || pageUrl.searchParams.has('lang')) {
      redirectTo = '/';
      pageUrl.searchParams.delete('lang');
    }
  } else if (legacyMatch) redirectTo = '/archive/teaser' + legacyMatch[1] + '.html';
  else if (oldRoot.includes(pathname)) redirectTo = '/archive/index.html';
  if (redirectTo) {
    res.writeHead(301, { Location: redirectTo + pageUrl.search });
    res.end();
    return;
  }
  let targetFile;
  if (pathname === '/') {
    targetFile = 'index.html';
  } else if (pathname === '/ja/') {
    targetFile = 'ja/index.html';
  } else if (['/hello', '/hello/', '/hello.html'].includes(pathname)) {
    targetFile = 'hello/index.html';
  } else if (['/hello96', '/hello96/', '/hello96.html'].includes(pathname)) {
    targetFile = 'hello96/index.html';
  } else if (['/hello97', '/hello97/', '/hello97.html'].includes(pathname)) {
    targetFile = 'hello97/index.html';
  } else if (['/hello98', '/hello98/', '/hello98.html'].includes(pathname)) {
    targetFile = 'hello98/index.html';
  } else if (['/hello99', '/hello99/', '/hello99.html'].includes(pathname)) {
    targetFile = 'hello99/index.html';
  } else if (['/detail', '/detail/', '/detail.html'].includes(pathname)) {
    targetFile = 'detail/index.html';
  } else if (['/teaser10', '/teaser10/', '/teaser10.html'].includes(pathname)) {
    targetFile = 'teaser10.html';
  } else if (['/teaser7', '/teaser7/', '/teaser7.html', '/ja/teaser7', '/ja/teaser7/'].includes(pathname)) {
    targetFile = 'teaser7.html';
  } else if (['/teaser6', '/teaser6/', '/teaser6.html', '/ja/teaser6', '/ja/teaser6/'].includes(pathname)) {
    targetFile = 'teaser6.html';
  } else if (['/teaser5', '/teaser5/', '/teaser5.html'].includes(pathname)) {
    targetFile = 'teaser5.html';
  } else if (pathname === '/archive' || pathname === '/archive/') {
    targetFile = 'archive/index.html';
  } else if (/^\/archive\/teaser[1-4]\/?$/.test(pathname)) {
    targetFile = pathname.replace(/^\/+|\/+$/g, '') + '.html';
  } else if (['/teaser-review', '/teaser-review/'].includes(pathname)) {
    targetFile = 'teaser-review.html';
  } else if (pathname === '/favicon.ico') {
    targetFile = 'hello/favicon.ico';
  } else {
    targetFile = pathname.replace(/^\/+/, '');
  }

  // Prevent directory traversal
  const safePath = path.normalize(targetFile).replace(/^(\.\.[\/\\])+/, '');
  const filePath = path.join(PUBLIC_DIR, safePath);

  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  // Block hidden files or server configuration files
  const baseName = path.basename(filePath);
  if (
    filePath.startsWith(path.join(PUBLIC_DIR, 'server') + path.sep) ||
    filePath.startsWith(path.join(PUBLIC_DIR, 'tests') + path.sep) ||
    filePath.startsWith(path.join(PUBLIC_DIR, 'docs') + path.sep) ||
    filePath.startsWith(path.join(PUBLIC_DIR, 'node_modules') + path.sep) ||
    baseName.startsWith('.') ||
    baseName === 'Dockerfile' ||
    baseName === 'cloudbuild.yaml' ||
    baseName === 'server.js'
  ) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('404 Not Found');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    if (safePath === 'assets/mail/showcase-v7/PretendardVariable.woff2') res.setHeader('Access-Control-Allow-Origin', '*');

    if (targetFile.startsWith('archive/') || /^(teaser|pair|mobile-single|hello|detail|imweb-|ja\/)/.test(targetFile)) res.setHeader('X-Robots-Tag', 'noindex, follow');

    if (ext === '.html' || targetFile.startsWith('hello/') || targetFile.startsWith('hello96/') || targetFile.startsWith('hello97/') || targetFile.startsWith('hello98/') || targetFile.startsWith('hello99/') || targetFile.startsWith('detail/')) {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    } else {
      res.setHeader('Cache-Control', 'public, max-age=86400');
    }

    res.setHeader('Accept-Ranges', 'bytes');
    const rangeHeader = req.headers.range;
    if (rangeHeader && stats.size > 0) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
      const start = match && match[1] ? parseInt(match[1], 10) : 0;
      const end = match && match[2] ? parseInt(match[2], 10) : stats.size - 1;
      if (!match || Number.isNaN(start) || Number.isNaN(end) || start > end || end >= stats.size) {
        res.statusCode = 416;
        res.setHeader('Content-Range', `bytes */${stats.size}`);
        res.end();
        return;
      }
      res.statusCode = 206;
      res.setHeader('Content-Type', contentType);
      res.setHeader('Content-Range', `bytes ${start}-${end}/${stats.size}`);
      res.setHeader('Content-Length', end - start + 1);
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      const rangedStream = fs.createReadStream(filePath, { start, end });
      rangedStream.on('error', () => {
        if (!res.headersSent) {
          res.statusCode = 500;
          res.end('Internal Server Error');
        }
      });
      rangedStream.pipe(res);
      return;
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Length', stats.size);

    if (req.method === 'HEAD') {
      res.end();
      return;
    }

    const stream = fs.createReadStream(filePath);
    stream.on('error', () => {
      if (!res.headersSent) {
        res.statusCode = 500;
        res.end('Internal Server Error');
      }
    });
    stream.pipe(res);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`SAI production server listening on http://${HOST}:${PORT}`);
});

