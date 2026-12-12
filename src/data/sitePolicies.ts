export type PolicyLang = 'en' | 'ko' | 'ja';

export interface PolicyLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface PolicySection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  links?: PolicyLink[];
}

export interface PolicyDocument {
  pageTitle: string;
  metaDescription: string;
  heading: string;
  subtitle: string;
  lastUpdatedLabel: string;
  lastUpdatedDate: string;
  operatorLabel: string;
  operatorValue: string;
  intro: string;
  sections: PolicySection[];
}

export interface AboutFeatureCard {
  id: 'mission' | 'privacy' | 'global';
  title: string;
  desc: string;
}

export interface AboutProseSection {
  title: string;
  paragraphs: string[];
}

export interface AboutContent {
  pageTitle: string;
  metaDescription: string;
  heading: string;
  subtitle: string;
  operatorBadge: string;
  cards: AboutFeatureCard[];
  sections: AboutProseSection[];
  standardsTitle: string;
  standards: string[];
  reviewSummary: string;
  exploreBlog: string;
  contactTeam: string;
}

export interface ContactTopic {
  id: 'bug' | 'idea' | 'shield';
  title: string;
  desc: string;
}

export interface ContactContent {
  pageTitle: string;
  metaDescription: string;
  heading: string;
  subtitle: string;
  topicsTitle: string;
  topics: ContactTopic[];
  supportTitle: string;
  supportDesc: string;
  openFormLabel: string;
  emailLabel: string;
  operatorLabel: string;
  operatorName: string;
  responseTime: string;
  quickLinksTitle: string;
  aboutLink: string;
  privacyLink: string;
  termsLink: string;
}

export interface SitePoliciesBundle {
  about: AboutContent;
  privacy: PolicyDocument;
  terms: PolicyDocument;
  contact: ContactContent;
}

export const SITE_OPERATOR = {
  brand: 'DevToolz',
  operator: 'ZezeLab',
  domain: 'https://www.zezelab.xyz',
  email: 'support@zezelab.xyz',
  googleFormUrl:
    'https://docs.google.com/forms/d/e/1FAIpQLSeTRGpcnf75QdJMVMtp3MQ0TlhKvPFCCVlX9pgolqlYxgVYSw/viewform?usp=publish-editor',
  lastUpdated: '2026-12-12',
} as const;

export const sitePolicies: Record<PolicyLang, SitePoliciesBundle> = {
  en: {
    about: {
      pageTitle: 'About DevToolz | Mission, Operator & Technical Standards',
      metaDescription:
        'Learn about DevToolz, operated by ZezeLab: 28 browser-based developer & AI utilities built on verified client-side processing, open web standards, and transparent technical governance.',
      heading: 'About DevToolz',
      subtitle:
        'A clean, client-side engineering workspace operated by ZezeLab to deliver fast, standard-compliant developer and AI prompt utilities without sending payloads to external servers.',
      operatorBadge: 'Operated by ZezeLab (www.zezelab.xyz) · Last Verified: 2026-12-12',
      cards: [
        {
          id: 'mission',
          title: 'Practical Engineering Focus',
          desc: 'Twenty-eight focused utilities covering JSON validation, JWT inspection, cryptography, text diffing, and LLM prompt engineering.',
        },
        {
          id: 'privacy',
          title: 'Verified Client-Side Processing',
          desc: 'All interactive tools execute in local browser RAM using Web Crypto, RegExp, and Canvas APIs—never uploading tool inputs to ZezeLab servers.',
        },
        {
          id: 'global',
          title: 'Trilingual Technical Reference',
          desc: 'Maintained natively in English, Korean, and Japanese alongside 14 engineering articles with code examples and official spec citations.',
        },
      ],
      sections: [
        {
          title: 'Why ZezeLab Built DevToolz',
          paragraphs: [
            'Software engineers regularly juggle dozens of single-purpose websites just to format an API JSON payload, inspect a JWT claim, verify regular expressions, or estimate LLM token budgets. Many ad-heavy utility sites either bury tools in distracting pop-ups or silently proxy user inputs through backend APIs.',
            'ZezeLab built DevToolz to unify 28 everyday developer and AI workflow utilities in one predictable workspace where execution happens inside your browser tab.',
          ],
        },
        {
          title: 'Verified Data Processing Architecture',
          paragraphs: [
            'During our technical codebase audit on December 12, 2026, we verified that none of the 28 tool modules issue fetch, XMLHttpRequest, WebSocket, or form-upload calls for user tool inputs. Formatting, hashing, UUID v4 generation, Base64 conversion, diff comparison, image resizing, and BPE token counting all execute locally in browser memory.',
            'For basic UI continuity—such as dark/light theme preference, pinned favorite tools, local tool-usage counts, and banner acknowledgment—DevToolz stores non-sensitive state only in your browser localStorage.',
          ],
        },
        {
          title: 'Operating Model & Sustainable Free Access',
          paragraphs: [
            'DevToolz is provided free of charge by ZezeLab without login walls or paywalls. Hosting, domain maintenance, and continuous documentation updates are supported by standard display advertising (Google AdSense and Kakao AdFit) plus aggregate site measurement (Google Analytics 4, Microsoft Clarity, Naver Analytics), disclosed transparently in our Privacy Policy.',
          ],
        },
      ],
      standardsTitle: 'Technical Review & Content Update Principles',
      standards: [
        'Specification Compliance: Parsers, UUID generators, JWT decoders, and Base64 utilities are verified against RFC 8259 (JSON), RFC 9562 (UUID), RFC 7519 (JWT), RFC 4648 (Base64), and W3C Web Crypto standards.',
        'Codebase & Network Verification: Tool implementations are periodically audited to verify zero server-side input transmission and strict XSS output escaping (such as escaping raw HTML inside the Markdown preview).',
        'Living Documentation Cadence: Each of the 28 tools and 14 technical articles includes runnable examples, edge-case limitations, and dated revision logs reviewed through December 12, 2026.',
      ],
      reviewSummary:
        'Questions, bug reports, or specification feedback can be sent directly to support@zezelab.xyz or via our Contact page.',
      exploreBlog: 'Read Technical Articles',
      contactTeam: 'Contact ZezeLab Team',
    },

    privacy: {
      pageTitle: 'Privacy Policy | DevToolz (ZezeLab)',
      metaDescription:
        'Full disclosure of DevToolz client-side data processing, localStorage usage, Google AdSense, Kakao AdFit, Google Analytics 4, Microsoft Clarity, Naver Analytics, and opt-out controls.',
      heading: 'Privacy Policy',
      subtitle:
        'How ZezeLab handles tool execution, browser local storage, third-party analytics, and display advertising on DevToolz.',
      lastUpdatedLabel: 'Last Updated & Audited',
      lastUpdatedDate: '2026-12-12',
      operatorLabel: 'Operator',
      operatorValue: 'ZezeLab (https://www.zezelab.xyz) · support@zezelab.xyz',
      intro:
        'DevToolz (https://www.zezelab.xyz), operated by ZezeLab, respects developer privacy and believes security claims must match actual network behavior. This Privacy Policy documents how our 28 utilities process data locally, what limited browser storage is used, and which third-party advertising and analytics services operate on the website.',
      sections: [
        {
          id: 'local-processing',
          title: '1. Verified Client-Side Tool Execution & Local Storage',
          paragraphs: [
            'Based on code and network inspection across all 28 interactive utilities (including JSON Formatter, JWT Decoder, Password Generator, Hash Generator, Diff Checker, Image Compressor, Regex Tester, Markdown Editor, and LLM Token Counter), DevToolz does not transmit, upload, or store user tool inputs on ZezeLab servers.',
            'All calculations execute inside browser RAM using standard Web APIs (native JavaScript, Web Crypto API window.crypto, HTML5 Canvas, RegExp) and bundled client-side libraries. Generated passwords and sensitive inputs are never written to cookies or localStorage.',
          ],
          bullets: [
            'Optional External URLs in QR Generator: If you voluntarily paste a remote image URL into the optional Logo URL field of the QR Code Generator, your browser fetches that image directly from the external host you specified to draw the preview canvas.',
            'Functional browser localStorage keys: DevToolz uses browser localStorage strictly for local UI state—theme preference (devtoolz-theme), pinned tool shortcuts (devtoolz-favorites), per-device tool usage counts (devtoolz-tool-usage), and cookie notice dismissal (devtoolz-cookie-consent). You can clear these anytime in browser site settings.',
          ],
        },
        {
          id: 'advertising',
          title: '2. Third-Party Advertising Partners (Google AdSense & Kakao AdFit)',
          paragraphs: [
            'To keep all 28 developer utilities and engineering articles free without paywalls, DevToolz displays advertisements through third-party ad networks. These partners may set or read cookies, web beacons, or device identifiers in your browser independently of your tool inputs.',
          ],
          bullets: [
            'Google AdSense (Publisher ID: ca-pub-6665469928782647): Uses advertising cookies to deliver relevant ads and limit ad repetition based on prior visits to this site and other websites.',
            'Kakao AdFit: Loaded on the main directory page to serve display advertisements in accordance with Kakao privacy and ad policies.',
            'No Access to Tool Payloads: Ad scripts never receive, inspect, or harvest text, code, tokens, or files entered inside DevToolz tool editors.',
          ],
          links: [
            { label: 'Google Ads Settings (Opt out of personalized ads)', href: 'https://www.google.com/settings/ads', external: true },
            { label: 'Digital Advertising Alliance Opt-Out (aboutads.info)', href: 'https://www.aboutads.info', external: true },
          ],
        },
        {
          id: 'analytics',
          title: '3. Web Analytics, Hosting Logs & Usability Telemetry',
          paragraphs: [
            'While developer tools themselves require no backend API, the website loads hosting infrastructure logs and aggregate third-party analytics scripts on page visits to monitor uptime, regional traffic, page performance, and navigation ergonomics:',
          ],
          bullets: [
            'Google Analytics 4 (Measurement ID: G-0VN8XRP6LC): Collects aggregate metrics such as page URLs, referrer domain, device/browser type, and approximate region.',
            'Microsoft Clarity (Project ID: w8jq8k3kcn): Measures aggregate UI interaction heatmaps, scroll depth, and layout stability to detect usability or rendering issues.',
            'Naver Analytics (Site ID: 17482c5ed82af50): Tracks aggregate pageviews and search referral diagnostics.',
            'Standard Web Server Logs: Our hosting CDN records standard request metadata (IP address, user-agent, timestamp, HTTP status) briefly for DDoS protection, caching, and abuse prevention.',
          ],
          links: [
            { label: 'Google Analytics Opt-Out Browser Add-on', href: 'https://tools.google.com/dlpage/gaoptout', external: true },
          ],
        },
        {
          id: 'cookies-controls',
          title: '4. Cookies, Consent Notice & Your Privacy Controls (GDPR / CCPA)',
          paragraphs: [
            'Upon first visit, DevToolz displays a notice banner informing you of cookie and advertising usage; your acknowledgment state is stored locally in localStorage. Because display ad and site analytics scripts are embedded in our page shell for service operation and aggregate measurement, users who wish to block or limit tracking cookies should use browser-level cookie controls, tracking-protection extensions, or vendor opt-out tools listed above.',
            'Depending on your jurisdiction (including EEA/UK GDPR and California CCPA/CPRA), you may request information about any personal data you directly submitted to us via email or feedback form (such as support correspondence), request correction or deletion of correspondence, and opt out of personalized advertising.',
          ],
        },
        {
          id: 'contact-updates',
          title: '5. Policy Verification, Updates & Contact',
          paragraphs: [
            'ZezeLab reviews this Privacy Policy whenever tools, client dependencies, analytics providers, or advertising integrations change. All pages were audited and updated on December 12, 2026.',
            'For privacy inquiries, data deletion requests regarding support emails, or security disclosures, contact ZezeLab directly at support@zezelab.xyz or via our Contact page.',
          ],
        },
      ],
    },

    terms: {
      pageTitle: 'Terms of Service | DevToolz (ZezeLab)',
      metaDescription:
        'Terms of Service governing access to DevToolz browser utilities, client-side verification responsibilities, technical review standards, and third-party services.',
      heading: 'Terms of Service',
      subtitle:
        'Service rules, client-side accuracy responsibilities, technical review principles, and third-party terms for using DevToolz.',
      lastUpdatedLabel: 'Last Updated & Reviewed',
      lastUpdatedDate: '2026-12-12',
      operatorLabel: 'Operator',
      operatorValue: 'ZezeLab (https://www.zezelab.xyz) · support@zezelab.xyz',
      intro:
        'By accessing or using DevToolz (https://www.zezelab.xyz), operated by ZezeLab, you agree to these Terms of Service. If you do not agree with any section below, please discontinue using the website.',
      sections: [
        {
          id: 'scope',
          title: '1. Service Scope & Free Access',
          paragraphs: [
            'ZezeLab provides DevToolz as a free, browser-based collection of software engineering utilities, AI prompt tools, and technical reference guides for educational and professional development workflows.',
            'We may add, update, or retire tools and documentation without prior individual notice in order to maintain standard compliance and site reliability.',
          ],
        },
        {
          id: 'verification',
          title: '2. Client-Side Execution & User Output Verification',
          paragraphs: [
            'All tool computations execute locally in your browser without server persistence. While ZezeLab validates tools against established specifications (RFC 8259, RFC 9562, RFC 7519, RFC 4648, W3C Web Crypto), you retain full responsibility for inspecting and testing any generated schemas, TypeScript interfaces, regular expressions, cryptographic hashes, passwords, or formatted payloads before deploying them into production systems.',
            'Remember that JWT Decoder only decodes and inspects token claims visually—it never validates cryptographic signatures with private/public keys or grants authorization.',
          ],
        },
        {
          id: 'standards',
          title: '3. Technical Review & Content Governance',
          paragraphs: [
            'DevToolz tool guides and engineering blog articles are reviewed periodically (most recently on December 12, 2026) to align instructions with actual browser behavior and modern web specifications. External third-party API pricing figures in AI estimators (such as LLM Token Counter) are provided strictly as approximations and may change according to vendor pricing updates.',
          ],
        },
        {
          id: 'acceptable-use',
          title: '4. Acceptable Use',
          paragraphs: [
            'You agree to use DevToolz lawfully and not to attempt automated scraping abuse, denial-of-service traffic, security exploitation of hosting infrastructure, or unauthorized interference with advertisements and analytics scripts.',
          ],
        },
        {
          id: 'warranty-liability',
          title: '5. Disclaimer of Warranties & Limitation of Liability',
          paragraphs: [
            'All utilities and technical documentation are provided "as is" and "as available" without express or implied warranties of accuracy, uptime, fitness for a particular purpose, or non-infringement.',
            'To the fullest extent permitted by applicable law, ZezeLab and DevToolz contributors shall not be liable for any direct, indirect, incidental, special, or consequential damages (including production outages, data loss, or token billing variances) resulting from use of or inability to use this website.',
          ],
        },
        {
          id: 'ads-contact',
          title: '6. Third-Party Advertising, External Links & Contact',
          paragraphs: [
            'DevToolz displays third-party advertisements via Google AdSense and Kakao AdFit and cites external standards documentation (such as IETF RFCs, MDN Web Docs, and W3C specifications). ZezeLab does not control or endorse external destinations or third-party ad creatives.',
            'Questions about these Terms may be directed to support@zezelab.xyz or submitted via our Contact page.',
          ],
        },
      ],
    },

    contact: {
      pageTitle: 'Contact Us | DevToolz (ZezeLab)',
      metaDescription:
        'Contact ZezeLab for DevToolz bug reports, specification feedback, tool suggestions, privacy questions, or partnership inquiries.',
      heading: 'Contact Us',
      subtitle:
        'Reach the ZezeLab engineering team directly for bug reports, technical feedback, privacy inquiries, or new developer tool requests.',
      topicsTitle: 'How Can We Help?',
      topics: [
        {
          id: 'bug',
          title: 'Bug Reports & Spec Feedback',
          desc: 'Found an edge case in our JSON parser, regex highlighter, or timestamp converter? Share sample inputs and expected outputs.',
        },
        {
          id: 'idea',
          title: 'New Utility Requests',
          desc: 'Suggest developer, security, or AI prompt utilities you would like to run locally in your browser.',
        },
        {
          id: 'shield',
          title: 'Privacy, Security & Policy',
          desc: 'Questions about client-side execution, analytics/ad disclosures, cookie settings, or partnership inquiries.',
        },
      ],
      supportTitle: 'Direct Support Channels',
      supportDesc:
        'Submit structured bug reports or feature requests through our Google Form, or email ZezeLab directly at support@zezelab.xyz.',
      openFormLabel: 'Open Feedback Form',
      emailLabel: 'Official Support Email',
      operatorLabel: 'Operated by',
      operatorName: 'ZezeLab (DevToolz)',
      responseTime: 'Typical response time: within 2 business days',
      quickLinksTitle: 'Helpful Resources',
      aboutLink: 'About DevToolz & Architecture',
      privacyLink: 'Privacy Policy',
      termsLink: 'Terms of Service',
    },
  },

  ko: {
    about: {
      pageTitle: 'DevToolz 소개 | 운영 주체, 기술 아키텍처 및 검수 원칙',
      metaDescription:
        'ZezeLab이 운영하는 DevToolz의 개발 배경, 28개 도구의 브라우저 로컬 실행 검증 원칙, 표준 규격 준수 및 기술 콘텐츠 검수 체계를 안내합니다.',
      heading: 'DevToolz 소개',
      subtitle:
        'ZezeLab이 운영하는 브라우저 기반 개발자 워크스페이스로, 민감한 코드를 외부 서버로 전송하지 않고 28가지 핵심 개발·AI 유틸리티를 즉시 실행할 수 있도록 설계되었습니다.',
      operatorBadge: '운영 주체: ZezeLab (www.zezelab.xyz) · 최종 검수일: 2026-12-12',
      cards: [
        {
          id: 'mission',
          title: '실무 문제 해결 중심',
          desc: 'JSON 검증, JWT 분석, 암호화 난수 생성, 코드 비교, LLM 프롬프트 설계까지 28종의 실무 도구를 한곳에 제공합니다.',
        },
        {
          id: 'privacy',
          title: '검증된 클라이언트 로컬 실행',
          desc: '모든 도구는 Web Crypto, RegExp, HTML5 Canvas 등 브라우저 표준 API로 RAM 내부에서 실행되며 입력값을 서버로 업로드하지 않습니다.',
        },
        {
          id: 'global',
          title: '3개 국어 기술 레퍼런스',
          desc: '한국어·영어·일본어로 실무 코드 예제와 공식 표준(RFC·W3C) 근거가 포함된 14편의 기술 블로그와 도구 가이드를 제공합니다.',
        },
      ],
      sections: [
        {
          title: 'DevToolz 개발 배경',
          paragraphs: [
            '개발자는 실무 중 API 응답 JSON을 정리하거나 JWT 클레임을 확인하고 정규식을 테스트하기 위해 수많은 웹 도구를 오갑니다. 하지만 상당수 무료 유틸리티 사이트는 과도한 팝업 광고로 작업 흐름을 끊거나 입력 데이터를 원격 백엔드 서버로 전송하는 보안 위험을 안고 있습니다.',
            'ZezeLab은 불필요한 로그인이나 서버 전송 없이 브라우저 탭 안에서 즉시 검증·변환 작업을 마칠 수 있는 투명한 개발자 워크스페이스를 목표로 DevToolz를 구축했습니다.',
          ],
        },
        {
          title: '실제 코드 검사로 검증된 로컬 처리 구조',
          paragraphs: [
            '2026년 12월 12일 전체 28개 도구 페이지를 대상으로 네트워크 호출 여부를 점검한 결과, 어떠한 도구도 사용자의 입력 데이터를 ZezeLab 서버나 외부 API로 fetch, XMLHttpRequest, WebSocket 전송하지 않음을 확인했습니다. 파싱, 해싱, UUID v4 생성, Base64 변환, Diff 비교, 이미지 압축, BPE 토큰 계산 모두 브라우저 메모리에서 독립 실행됩니다.',
            '단, 다크/라이트 테마 설정, 즐겨찾기 도구 핀, 기기 내 사용 횟수 집계, 쿠키 안내 확인 여부 등 비민감 환경설정만 브라우저 localStorage에 저장됩니다.',
          ],
        },
        {
          title: '무료 운영 구조 및 투명한 외부 서비스 고지',
          paragraphs: [
            'DevToolz는 별도 회원가입이나 유료 결제 없이 무료로 제공됩니다. 서버 호스팅과 지속적인 기술 문서 업데이트를 유지하기 위해 디스플레이 광고(Google 애드센스, 카카오 애드핏) 및 익명 집계 분석 도구(Google 애널리틱스 4, Microsoft Clarity, 네이버 애널리틱스)를 운영하며, 모든 항목을 개인정보 처리방침에 투명하게 공개합니다.',
          ],
        },
      ],
      standardsTitle: '기술 검수 및 콘텐츠 업데이트 원칙',
      standards: [
        '공식 표준 규격 준수: 모든 파서·생성기·검사기는 RFC 8259(JSON), RFC 9562(UUID), RFC 7519(JWT), RFC 4648(Base64), W3C Web Crypto 표준 명세를 기준으로 동작을 검증합니다.',
        '코드·설명 일치성 검사: 도구 FAQ나 가이드 문구가 실제 브라우저 구현(예: 마크다운 에디터의 원시 HTML 이스케이프 처리, QR 로고 URL의 브라우저 직접 로딩 등)과 어긋나지 않도록 정기 점검합니다.',
        '최신화 및 변경 이력 관리: 28개 도구 가이드와 14개 기술 아티클은 2026년 12월 12일 기준 최신 실무 환경에 맞춰 검수·보완되었으며, 오류 제보 시 신속히 반영합니다.',
      ],
      reviewSummary:
        '도구 개선 제안이나 표준 규격 오류 제보는 공식 이메일(support@zezelab.xyz) 또는 문의하기 페이지를 통해 언제든 전달하실 수 있습니다.',
      exploreBlog: '기술 블로그 살펴보기',
      contactTeam: '운영팀(ZezeLab)에 문의하기',
    },

    privacy: {
      pageTitle: '개인정보 처리방침 | DevToolz (ZezeLab)',
      metaDescription:
        'DevToolz(ZezeLab 운영)의 클라이언트 로컬 처리 범위, 브라우저 localStorage 저장 항목, Google 애드센스·카카오 애드핏 광고 및 GA4·Clarity·네이버 애널리틱스 이용 내역과 거부 방법을 확인하세요.',
      heading: '개인정보 처리방침',
      subtitle:
        'ZezeLab이 운영하는 DevToolz의 도구 데이터 로컬 처리 방식, 브라우저 저장소, 외부 웹 분석 및 광고 서비스 운영 기준을 투명하게 안내합니다.',
      lastUpdatedLabel: '최종 개정 및 검수일',
      lastUpdatedDate: '2026-12-12',
      operatorLabel: '운영 주체',
      operatorValue: 'ZezeLab (https://www.zezelab.xyz) · support@zezelab.xyz',
      intro:
        'ZezeLab이 운영하는 DevToolz(https://www.zezelab.xyz)는 방문자의 개인정보와 소스 코드 보안을 최우선으로 생각합니다. 본 방침은 실제 코드와 네트워크 동작을 기준으로 도구의 로컬 처리 범위, 브라우저 저장소 사용 내역, 외부 분석·광고 스크립트 동작 및 거부 방법을 정확히 고지합니다.',
      sections: [
        {
          id: 'local-processing',
          title: '1. 검증된 클라이언트 로컬 처리 및 브라우저 저장소(localStorage) 범위',
          paragraphs: [
            '전체 28개 개발자·AI 도구(JSON 포매터, JWT 디코더, 비밀번호 생성기, 해시 생성기, Diff 비교기, 이미지 압축기, 정규식 테스터, 마크다운 에디터, 토큰 카운터 등)의 실제 코드를 점검한 결과, 사용자가 도구 입력창에 붙여넣거나 업로드한 데이터는 ZezeLab 서버로 전송되거나 저장되지 않습니다.',
            '모든 연산은 브라우저 메모리(RAM) 안에서 Web API(네이티브 JS, Web Crypto API window.crypto, HTML5 Canvas, RegExp)와 내장 라이브러리를 통해 100% 로컬 처리됩니다. 생성된 비밀번호나 토큰·JSON 데이터는 쿠키나 localStorage에 기록되지 않습니다.',
          ],
          bullets: [
            'QR 코드 로고 URL 입력 시 예외 안내: QR 코드 생성기에서 사용자가 자발적으로 외부 로고 이미지 URL을 입력한 경우, 캔버스 합성을 위해 사용자의 브라우저가 해당 외부 이미지 주소에 직접 이미지를 요청합니다(ZezeLab 서버를 경유하지 않음).',
            '기능성 localStorage 저장 키: 화면 테마(devtoolz-theme), 즐겨찾기 도구 목록(devtoolz-favorites), 기기 내 도구 사용 빈도(devtoolz-tool-usage), 쿠키 안내 배너 확인 여부(devtoolz-cookie-consent)만 브라우저에 저장되며 브라우저 설정에서 언제든 삭제할 수 있습니다.',
          ],
        },
        {
          id: 'advertising',
          title: '2. 제3자 디스플레이 광고 서비스 (Google 애드센스 및 카카오 애드핏)',
          paragraphs: [
            'DevToolz의 28개 도구와 기술 문서를 로그인·유료 결제 없이 무료로 제공하기 위해 제3자 광고 플랫폼을 연동하고 있습니다. 광고 스크립트는 도구의 입력 내용과 완전히 격리되어 동작하며, 광고 게재를 위해 쿠키나 웹 비콘·기기 식별자를 사용할 수 있습니다.',
          ],
          bullets: [
            'Google 애드센스 (게시자 ID: ca-pub-6665469928782647): 본 사이트 및 타 사이트 방문 기록을 바탕으로 맞춤형 광고를 제공하거나 중복 노출을 제어하기 위해 광고 쿠키를 사용할 수 있습니다.',
            '카카오 애드핏 (Kakao AdFit): 메인 홈 화면에 디스플레이 광고를 노출하기 위해 로드되며 카카오의 광고·개인정보 처리 기준을 따릅니다.',
            '도구 입력 데이터 접근 불가: 광고 파트너사는 사용자가 JSON·JWT·비밀번호 등 도구 입력창에 입력한 텍스트나 파일에 접근하지 못합니다.',
          ],
          links: [
            { label: 'Google 광고 설정 (맞춤 광고 해제)', href: 'https://www.google.com/settings/ads', external: true },
            { label: '제3자 맞춤 광고 쿠키 거부 (aboutads.info)', href: 'https://www.aboutads.info', external: true },
          ],
        },
        {
          id: 'analytics',
          title: '3. 웹 분석 도구 및 호스팅 접속 로그',
          paragraphs: [
            '도구 연산 자체는 서버 통신이 없으나, 서비스 안정성 점검과 페이지 방문 통계 파악을 위해 페이지 로드 시 아래의 호스팅 로그 및 제3자 웹 분석 도구가 동작합니다.',
          ],
          bullets: [
            'Google 애널리틱스 4 (측정 ID: G-0VN8XRP6LC): 방문 페이지 경로, 유입 경로, 브라우저·OS 환경, 국가 단위 통계 등 비개인식별 집계 지표를 측정합니다.',
            'Microsoft Clarity (프로젝트 ID: w8jq8k3kcn): 레이아웃 안정성과 화면 탐색 흐름을 개선하기 위해 집계된 UI 상호작용 통계를 수집합니다.',
            '네이버 애널리틱스 (사이트 ID: 17482c5ed82af50): 검색 유입 및 페이지별 방문 현황을 집계합니다.',
            '호스팅 CDN 표준 로그: 부정 트래픽 방어 및 캐시 전송을 위해 접속 IP, User-Agent, 접속 일시 등 표준 HTTP 로그가 호스팅 인프라 수준에서 단기 기록됩니다.',
          ],
          links: [
            { label: 'Google 애널리틱스 차단 브라우저 부가기능', href: 'https://tools.google.com/dlpage/gaoptout', external: true },
          ],
        },
        {
          id: 'cookies-controls',
          title: '4. 쿠키 안내 배너, 정보주체 권리(GDPR/CCPA) 및 차단 방법',
          paragraphs: [
            '최초 방문 시 화면 하단에 쿠키 및 광고 사용 안내 배너가 표시되며 확인 상태는 localStorage에 기록됩니다. 다만 디스플레이 광고와 웹 분석 스크립트는 사이트 기본 셸에 포함되어 페이지 방문 시 자동 로드되므로, 분석·광고 쿠키 수집을 원하지 않으실 경우 브라우저 설정의 쿠키 차단·추적 방지 기능이나 위 제3자 거부 도구를 활용해 주세요.',
            '이용자는 GDPR 및 CCPA 등 관련 법령에 따라 문의 이메일·양식을 통해 직접 전달한 문의 정보에 대한 열람·정정·삭제를 요청할 수 있으며, 맞춤형 광고 수신을 언제든 거부할 수 있습니다.',
          ],
        },
        {
          id: 'contact-updates',
          title: '5. 기술 검수·개정 이력 및 문의처',
          paragraphs: [
            'ZezeLab은 연동된 외부 서비스나 도구 구조가 변경될 때마다 본 개인정보 처리방침을 재검수하여 갱신합니다(최근 전체 점검일: 2026년 12월 12일).',
            '개인정보 보호 관련 문의나 문의 내역 삭제 요청, 보안 취약점 제보는 support@zezelab.xyz 또는 문의하기 페이지를 통해 접수해 주세요.',
          ],
        },
      ],
    },

    terms: {
      pageTitle: '서비스 이용약관 | DevToolz (ZezeLab)',
      metaDescription:
        'ZezeLab이 운영하는 DevToolz 개발자 도구 이용 약관, 로컬 실행 결과의 검증 책임, 콘텐츠 검수 기준 및 제3자 광고·외부 링크 면책 조항을 안내합니다.',
      heading: '서비스 이용약관',
      subtitle:
        'DevToolz 무료 웹 유틸리티 이용 조건, 결과물 검증 책임, 기술 검수 기준 및 법적 면책 조항입니다.',
      lastUpdatedLabel: '최종 개정 및 검수일',
      lastUpdatedDate: '2026-12-12',
      operatorLabel: '운영 주체',
      operatorValue: 'ZezeLab (https://www.zezelab.xyz) · support@zezelab.xyz',
      intro:
        '본 약관은 ZezeLab이 운영하는 DevToolz(https://www.zezelab.xyz) 웹사이트와 브라우저 기반 개발자 도구 및 기술 콘텐츠의 이용 조건을 규정합니다. 사이트를 이용함으로써 본 약관에 동의한 것으로 간주됩니다.',
      sections: [
        {
          id: 'scope',
          title: '1. 서비스 제공 범위 및 무료 이용',
          paragraphs: [
            'ZezeLab은 소프트웨어 개발자와 학습자를 위해 28종의 브라우저 실행 유틸리티와 기술 가이드를 무료로 제공합니다.',
            '운영자는 품질 개선, 보안 패치, 표준 변경 대응을 위해 사전 개별 통지 없이 도구 기능이나 문서를 수정하거나 종료할 수 있습니다.',
          ],
        },
        {
          id: 'verification',
          title: '2. 클라이언트 로컬 실행 및 출력 결과 검증 책임',
          paragraphs: [
            '모든 도구는 사용자 기기의 브라우저에서 로컬로 실행되며 서버에 작업 이력을 보관하지 않습니다. ZezeLab은 RFC 8259, RFC 9562, RFC 7519, RFC 4648, W3C Web Crypto 등 국제 표준을 바탕으로 도구를 구현하나, 생성된 JSON Schema, TypeScript 타입, 정규표현식, 해시, 비밀번호, 변환 결과를 실제 프로덕션 코드에 적용하기 전 최종 검증할 책임은 사용자에게 있습니다.',
            '특히 JWT 디코더는 토큰의 Header·Payload 클레임 구조를 시각적으로 해석할 뿐, 비밀키 기반 서명 진위 검증이나 권한 인가를 수행하지 않습니다.',
          ],
        },
        {
          id: 'standards',
          title: '3. 기술 검수 및 문서 최신성 원칙',
          paragraphs: [
            'DevToolz의 모든 도구 가이드와 기술 블로그 문서는 실제 브라우저 구현 및 최신 표준에 부합하도록 정기적으로 검수됩니다(최종 검수일: 2026년 12월 12일). 단, LLM 토큰 카운터 등에 표시되는 외부 모델 단가 정보는 비용 추정을 위한 참고치이므로 실제 API 청구 전 각 제공사의 공식 요금표를 확인하시기 바랍니다.',
          ],
        },
        {
          id: 'acceptable-use',
          title: '4. 금지 행위',
          paragraphs: [
            '이용자는 본 서비스를 적법한 목적으로만 사용해야 하며, 호스팅 인프라에 과부하를 유발하는 비정상 자동화 스크래핑, 서비스 거부 공격, 보안 취약점 악용, 광고 시스템 부정 클릭 등을 해서는 안 됩니다.',
          ],
        },
        {
          id: 'warranty-liability',
          title: '5. 보증의 부인 및 책임 제한',
          paragraphs: [
            '본 사이트의 모든 도구와 기술 문서는 어떠한 명시적 또는 묵시적 보증(상업성, 특정 목적 적합성, 무중단·무오류 보장 포함) 없이 "있는 그대로(AS-IS)" 제공됩니다.',
            '관련 법령이 허용하는 최대 범위 내에서 ZezeLab 및 기여자는 본 사이트 이용 또는 이용 불가로 인해 발생한 데이터 손실, 서비스 장애, 비용 차이, 간접적·부수적 손해에 대해 책임을 지지 않습니다.',
          ],
        },
        {
          id: 'ads-contact',
          title: '6. 제3자 광고, 외부 참고 링크 및 문의처',
          paragraphs: [
            'DevToolz는 Google 애드센스 및 카카오 애드핏 광고를 게재하며, 기술 문서 본문에서 IETF RFC·MDN·W3C 등 외부 공식 문서 링크를 인용합니다. ZezeLab은 제3자 광고 내용이나 외부 사이트의 정책·정확성에 대해 책임을 지지 않습니다.',
            '약관 관련 문의는 support@zezelab.xyz 또는 문의하기 페이지를 통해 접수하실 수 있습니다.',
          ],
        },
      ],
    },

    contact: {
      pageTitle: '문의하기 | DevToolz (ZezeLab)',
      metaDescription:
        'DevToolz를 운영하는 ZezeLab 팀에 버그 제보, 표준 규격 피드백, 신규 도구 요청, 개인정보 및 제휴 문의를 전달하세요.',
      heading: '문의하기',
      subtitle:
        '오류 제보, 신규 개발자 도구 제안, 개인정보 및 정책 확인, 제휴 문의가 있으시면 운영팀(ZezeLab)에 언제든 연락해 주세요.',
      topicsTitle: '문의 가능 항목 안내',
      topics: [
        {
          id: 'bug',
          title: '오류 제보 및 표준 규격 피드백',
          desc: 'JSON 파서, 정규표현식 테스터, 타임스탬프 변환 등에서 예외 케이스를 발견하셨다면 입력 예시와 함께 제보해 주세요.',
        },
        {
          id: 'idea',
          title: '신규 개발자 도구 제안',
          desc: '브라우저에서 서버 전송 없이 바로 실행하고 싶은 개발·보안·AI 프롬프트 유틸리티 아이디어를 제안해 주세요.',
        },
        {
          id: 'shield',
          title: '개인정보 보호·정책 및 제휴 문의',
          desc: '클라이언트 로컬 처리 검증, 광고·분석 도구 고지, 쿠키 설정 또는 운영 제휴 관련 문의를 접수합니다.',
        },
      ],
      supportTitle: '공식 문의 채널',
      supportDesc:
        '체계적인 버그 리포트나 기능 요청은 Google 문의 양식으로 제출하거나, 아래 ZezeLab 공식 지원 이메일로 직접 보내실 수 있습니다.',
      openFormLabel: '문의 양식 열기',
      emailLabel: '공식 지원 이메일',
      operatorLabel: '운영 주체',
      operatorName: 'ZezeLab (DevToolz)',
      responseTime: '평균 답변 소요 시간: 영업일 기준 2일 이내',
      quickLinksTitle: '관련 안내 페이지',
      aboutLink: 'DevToolz 소개 및 기술 원칙',
      privacyLink: '개인정보 처리방침',
      termsLink: '서비스 이용약관',
    },
  },

  ja: {
    about: {
      pageTitle: 'DevToolzについて | 運営主体・技術アーキテクチャ・品質基準',
      metaDescription:
        'ZezeLabが運営するDevToolzの開発理念、28種ツールのローカル実行検証、標準仕様への準拠、技術コンテンツの更新体制をご紹介します。',
      heading: 'DevToolzについて',
      subtitle:
        'ZezeLabが運営するブラウザ完結型の開発者ワークスペースです。入力データを外部サーバーへ送信することなく、28種類の開発・AIユーティリティを安全に実行できます。',
      operatorBadge: '運営主体：ZezeLab (www.zezelab.xyz) · 最終検証日：2026-12-12',
      cards: [
        {
          id: 'mission',
          title: '実務課題の迅速な解決',
          desc: 'JSON検証、JWT解析、暗号論的パスワード生成、差分比較、LLMプロンプト設計まで28の専用ツールを提供します。',
        },
        {
          id: 'privacy',
          title: '検証済みのローカル処理',
          desc: 'Web Crypto API・RegExp・HTML5 Canvasなど標準Web APIのみで動作し、ツール入力値をZezeLabサーバーへ送信しません。',
        },
        {
          id: 'global',
          title: '3言語での技術リファレンス',
          desc: '日本語・英語・韓国語それぞれで、コード例とRFC・W3C等の公式仕様に基づいた14本の技術記事および詳細ガイドを公開しています。',
        },
      ],
      sections: [
        {
          title: 'DevToolzを開発した理由',
          paragraphs: [
            '開発現場では、JSONの整形やJWTクレームの確認、正規表現の検証、トークン数の見積もりなどを行うためだけに複数のツールサイトを行き来しがちです。しかし、一部のツールサイトでは過剰なポップアップ広告が表示されたり、入力データが外部サーバーへ送信されてしまうリスクがあります。',
            'ZezeLabは、登録や外部通信を必要とせず、単一のクリーンなブラウザ空間で主要な開発・AI設計タスクを完結できる環境を目指してDevToolzを構築しました。',
          ],
        },
        {
          title: 'ソースコード監査に基づくデータ処理の透明性',
          paragraphs: [
            '2026年12月12日に実施した全28ツールのコード監査において、ユーザーのツール入力データを対象としたfetch、XMLHttpRequest、WebSocket送信が存在しないことを確認しています。JSONパース、暗号ハッシュ、UUID v4生成、Base64変換、画像圧縮、BPEトークン計算はすべてブラウザのメモリ上で完結します。',
            'テーマ設定、お気に入りピン留め、端末内の利用回数カウント、Cookie通知の確認状態といった非機密な設定情報のみをブラウザのlocalStorageに保存します。',
          ],
        },
        {
          title: '無料提供の継続と広告・解析の開示',
          paragraphs: [
            'DevToolzは会員登録や課金なしでどなたでも無料でご利用いただけます。ホスティング維持と継続的な機能改善のため、ディスプレイ広告（Google AdSense・Kakao AdFit）およびアクセス解析（Google Analytics 4・Microsoft Clarity・Naver Analytics）を導入しており、プライバシーポリシーにて詳細を開示しています。',
          ],
        },
      ],
      standardsTitle: '技術レビューとコンテンツ更新の原則',
      standards: [
        '標準仕様への準拠：パーサーや生成器はRFC 8259（JSON）、RFC 9562（UUID）、RFC 7519（JWT）、RFC 4648（Base64）、W3C Web Crypto仕様に基づいて検証しています。',
        '実装と説明の一致保証：各ツールのFAQや注意事項（Markdownプレビューでの生HTMLエスケープ処理、QRロゴURL指定時のブラウザ直接読込など）が実際の挙動と完全に一致するよう定期点検しています。',
        '継続的な改訂管理：全28ツールの技術ガイドおよび14本の技術記事は2026年12月12日時点で最新化・レビュー済みです。',
      ],
      reviewSummary:
        '仕様に関するご質問、不具合のご報告、改善要望は support@zezelab.xyz またはお問い合わせページよりお寄せください。',
      exploreBlog: '技術ブログを見る',
      contactTeam: 'ZezeLabチームへ問い合わせる',
    },

    privacy: {
      pageTitle: 'プライバシーポリシー | DevToolz (ZezeLab)',
      metaDescription:
        'ZezeLab運営のDevToolzにおけるブラウザ内ローカル処理、localStorage保存項目、Google AdSense・Kakao AdFit広告、GA4・Clarity・Naver Analyticsの利用とオプトアウト方法を案内します。',
      heading: 'プライバシーポリシー',
      subtitle:
        'DevToolzにおけるツールのローカル処理範囲、ブラウザ保存データ、アクセス解析、および広告配信に関する包括的な方針です。',
      lastUpdatedLabel: '最終改定・検証日',
      lastUpdatedDate: '2026-12-12',
      operatorLabel: '運営主体',
      operatorValue: 'ZezeLab (https://www.zezelab.xyz) · support@zezelab.xyz',
      intro:
        'ZezeLabが運営するDevToolz（https://www.zezelab.xyz）は、開発者の機密データとプライバシー保護を最重要事項としています。本ポリシーでは、実際のネットワーク動作およびコード監査の結果に基づき、ローカル処理の範囲、利用する外部解析・広告サービス、ならびにオプトアウト手順を正確に開示します。',
      sections: [
        {
          id: 'local-processing',
          title: '1. 検証済みのクライアント完結処理とlocalStorageの利用範囲',
          paragraphs: [
            '全28種類のツール（JSON整形、JWTデコーダー、パスワード生成、ハッシュ計算、差分比較、画像圧縮、正規表現テスター、Markdownエディター、トークン計算機など）のコードを検証した結果、入力欄に入力されたテキスト・コード・ファイルがZezeLabサーバーへアップロードまたは保存されることは一切ありません。',
            'すべての演算はブラウザのメモリ（RAM）内でWeb API（JavaScript、Web Crypto API window.crypto、HTML5 Canvas、RegExp）および内蔵ライブラリによって実行されます。生成されたパスワードやトークンはCookieやlocalStorageにも保存されません。',
          ],
          bullets: [
            'QRコード生成のロゴURL指定に関する補足：オプションの「ロゴURL」欄に外部画像URLを手動で入力した場合、プレビュー描画のためにご利用のブラウザが指定された外部ホストへ直接画像を読み込みます（ZezeLabサーバーは経由しません）。',
            '機能用localStorageキー：UIテーマ（devtoolz-theme）、お気に入り登録（devtoolz-favorites）、端末内での利用回数（devtoolz-tool-usage）、Cookie案内確認状態（devtoolz-cookie-consent）のみを保存します。ブラウザ設定からいつでも削除可能です。',
          ],
        },
        {
          id: 'advertising',
          title: '2. 第三者広告サービス（Google AdSense・Kakao AdFit）',
          paragraphs: [
            '全ツールおよび技術記事を無料で提供するため、第三者広告ネットワークを利用しています。広告スクリプトはツールの入力内容とは分離されており、広告配信のためにCookie・ウェブビーコン・識別子を使用する場合があります。',
          ],
          bullets: [
            'Google AdSense（パブリッシャーID：ca-pub-6665469928782647）：当サイトや他サイトへの過去アクセス情報に基づき、Cookieを使用して適切な広告の配信や表示頻度の制御を行います。',
            'Kakao AdFit：トップページの広告枠に表示され、Kakaoの広告・プライバシー基準に従って動作します。',
            'ツール入力内容への非アクセス：広告配信事業者がJSON・JWT・パスワードなどの入力データを取得または参照することはありません。',
          ],
          links: [
            { label: 'Google 広告設定（パーソナライズ広告の無効化）', href: 'https://www.google.com/settings/ads', external: true },
            { label: '第三者広告Cookieオプトアウト (aboutads.info)', href: 'https://www.aboutads.info', external: true },
          ],
        },
        {
          id: 'analytics',
          title: '3. アクセス解析ツールおよびサーバーアクセスログ',
          paragraphs: [
            'ツール演算自体は外部サーバー通信を行いませんが、サイトの安定運用、トラフィック傾向の把握、UI改善のためにページ表示時に以下の解析スクリプトおよび標準アクセスログが動作します。',
          ],
          bullets: [
            'Google Analytics 4（測定ID：G-0VN8XRP6LC）：閲覧ページ、参照元、ブラウザ種別、地域などの集計データを計測します。',
            'Microsoft Clarity（プロジェクトID：w8jq8k3kcn）：操作性やレイアウト安定性を改善するため、匿名化されたUI操作統計を計測します。',
            'Naver Analytics（サイトID：17482c5ed82af50）：検索流入やページビューの集計分析に使用します。',
            'ホスティングCDNログ：不正アクセス対策やキャッシュ配信のため、IPアドレス・User-Agent・アクセス日時等の標準ログがインフラ側で短期間保持されます。',
          ],
          links: [
            { label: 'Google Analytics オプトアウトアドオン', href: 'https://tools.google.com/dlpage/gaoptout', external: true },
          ],
        },
        {
          id: 'cookies-controls',
          title: '4. Cookie通知・利用者の権利（GDPR/CCPA）と制御方法',
          paragraphs: [
            '初回訪問時にはCookieと広告利用に関する案内バナーが表示され、確認状態はlocalStorageに記録されます。広告および解析スクリプトはサイト基盤に組み込まれページ読込時に動作するため、トラッキングや広告Cookieの保存を制限したい場合は、ブラウザのCookieブロック機能・追跡防止設定または上記オプトアウトページをご利用ください。',
            'EEA/UKのGDPRおよびカリフォルニア州CCPA等の適用法令に基づき、サポート窓口へ直接送信されたお問い合わせデータの開示・削除請求やパーソナライズ広告の拒否を行うことができます。',
          ],
        },
        {
          id: 'contact-updates',
          title: '5. ポリシーの定期検証・改定とお問い合わせ',
          paragraphs: [
            'ZezeLabはツール仕様や外部連携サービスの変更に応じて本ポリシーを継続的に見直し、更新しています（最終検証日：2026年12月12日）。',
            'プライバシーに関するご質問、サポートメール等の削除請求、セキュリティに関するご連絡は support@zezelab.xyz またはお問い合わせページよりご連絡ください。',
          ],
        },
      ],
    },

    terms: {
      pageTitle: '利用規約 | DevToolz (ZezeLab)',
      metaDescription:
        'ZezeLab運営のDevToolz利用規約。無料ユーティリティの利用範囲、ローカル演算結果の確認責任、技術レビュー方針、免責事項を定めています。',
      heading: '利用規約',
      subtitle:
        'DevToolzが提供する開発者ツールおよび技術ドキュメントの利用条件・確認責任・免責事項です。',
      lastUpdatedLabel: '最終改定・確認日',
      lastUpdatedDate: '2026-12-12',
      operatorLabel: '運営主体',
      operatorValue: 'ZezeLab (https://www.zezelab.xyz) · support@zezelab.xyz',
      intro:
        '本利用規約は、ZezeLabが運営するDevToolz（https://www.zezelab.xyz）のウェブサイトおよび各ユーティリティのご利用条件を定めるものです。本サイトをご利用いただくことで、本規約に同意されたものとみなします。',
      sections: [
        {
          id: 'scope',
          title: '1. サービス範囲と無料提供',
          paragraphs: [
            'ZezeLabは、ソフトウェアエンジニアおよび学習者の開発・検証業務を支援するため、28種類のブラウザ実行型ユーティリティと技術記事を無料で提供しています。',
            '品質向上や標準仕様の改定に伴い、事前の個別通知なくツールの仕様変更や公開終了を行う場合があります。',
          ],
        },
        {
          id: 'verification',
          title: '2. ローカル実行結果に対する利用者の確認責任',
          paragraphs: [
            'すべてのツールはご利用端末のブラウザ上でローカル実行され、入力・出力履歴をサーバーへ保存しません。ZezeLabはRFC 8259、RFC 9562、RFC 7519、RFC 4648、W3C Web Crypto等の標準規格に基づき実装・検証していますが、生成されたJSON Schema、TypeScript型定義、正規表現、ハッシュ、パスワード、変換結果を本番システムへ適用する前の最終確認は利用者ご自身の責任で行ってください。',
            'なお、JWTデコーダーはトークンのヘッダーおよびペイロード構造を視覚的に解析するものであり、秘密鍵・公開鍵を用いた署名検証や認証認可を行うものではありません。',
          ],
        },
        {
          id: 'standards',
          title: '3. 技術レビューと記載情報の最新性',
          paragraphs: [
            'ツールガイドおよび技術ブログ記事は、実際のブラウザ挙動と最新仕様に整合するよう定期的にレビューされています（最終確認日：2026年12月12日）。AIトークン計算機等に表示されるAPIコスト目安は概算値であり、実際の課金額は各AIプロバイダーの最新料金表をご確認ください。',
          ],
        },
        {
          id: 'acceptable-use',
          title: '4. 禁止事項',
          paragraphs: [
            '利用者は法令を遵守して本サービスを利用するものとし、サーバー負荷を引き起こす過剰な自動スクレイピング、DoS攻撃、インフラへの不正アクセス、広告・解析計測への不正な干渉を行ってはなりません。',
          ],
        },
        {
          id: 'warranty-liability',
          title: '5. 保証の否認および免責事項',
          paragraphs: [
            '本サイトのすべてのツールおよび技術情報は、商品性、特定目的適合性、無中断・無誤謬性を含め、明示・黙示を問わずいかなる保証もない「現状有姿（AS-IS）」で提供されます。',
            '適用法令が許容する最大限の範囲において、ZezeLabおよび開発者は本サイトの利用または利用不能から生じる損害（本番障害、データ損失、コスト差異等の直接・間接損害を含む）について責任を負いません。',
          ],
        },
        {
          id: 'ads-contact',
          title: '6. 第三者広告・外部リンクおよびお問い合わせ',
          paragraphs: [
            'DevToolzはGoogle AdSenseおよびKakao AdFitによる広告を掲載し、技術解説の中でIETF RFC・MDN・W3Cなどの外部公式ドキュメントへリンクしています。第三者広告の内容や外部リンク先サイトの安全性・正確性についてZezeLabは責任を負いません。',
            '本規約に関するお問い合わせは support@zezelab.xyz またはお問い合わせページまでご連絡ください。',
          ],
        },
      ],
    },

    contact: {
      pageTitle: 'お問い合わせ | DevToolz (ZezeLab)',
      metaDescription:
        'DevToolzを運営するZezeLabへの不具合報告、仕様フィードバック、新規ツール要望、プライバシー・提携に関するお問い合わせ窓口です。',
      heading: 'お問い合わせ',
      subtitle:
        '不具合のご報告、新規開発者ツールのリクエスト、プライバシーや運営方針に関するご質問はZezeLabチームまでお気軽にお送りください。',
      topicsTitle: 'お問い合わせ内容の例',
      topics: [
        {
          id: 'bug',
          title: '不具合報告・仕様フィードバック',
          desc: 'JSONパーサーや正規表現テスター、タイムスタンプ変換などで問題が見つかった場合は、再現入力とあわせてお知らせください。',
        },
        {
          id: 'idea',
          title: '新規ツールのリクエスト',
          desc: 'ブラウザ内で安全に実行したい開発・セキュリティ・AIプロンプト関連ツールのアイデアをお待ちしています。',
        },
        {
          id: 'shield',
          title: 'プライバシー・ポリシー・提携のご相談',
          desc: 'ローカル処理の仕組み、解析・広告開示、Cookie設定、その他運営に関するお問い合わせを受け付けています。',
        },
      ],
      supportTitle: '公式サポート窓口',
      supportDesc:
        'バグ報告や機能要望はGoogleフォームから送信いただくか、ZezeLab公式サポートメール（support@zezelab.xyz）へ直接お送りください。',
      openFormLabel: 'お問い合わせフォームを開く',
      emailLabel: '公式サポートメール',
      operatorLabel: '運営主体',
      operatorName: 'ZezeLab (DevToolz)',
      responseTime: '通常のご返信目安：2営業日以内',
      quickLinksTitle: '関連ページ',
      aboutLink: 'DevToolzについて・技術方針',
      privacyLink: 'プライバシーポリシー',
      termsLink: '利用規約',
    },
  },
};
