// When `npx gulp` reports a changed hash, replace the matching entry.
const inlineScriptHashes = [
    // inline-google-analytics: initialises the Google Analytics data layer and tracking ID.
    "'sha256-26FfYB0WAsKHsnA92jxqaHCDCNo7MV3NrLe1wgLwuI4='",
    // inline-app: runs navigation, sharing, sponsor and event updates, comments and subscriptions.
    "'sha256-QABc6fCMWZseKNILjDQF8j1ZM5MdssGls4YKYoeO+fE='"
];

const securityHeaders = {
    "Content-Security-Policy": [
        "default-src 'none'",
        "connect-src 'self' api.passwordpurgatory.com bloghelpers.troyhunt.com links.services.disqus.com syndication.twitter.com troyhunt.ghost.io cdn.jsdelivr.net/ghost/ *.google-analytics.com *.privacymanager.io",
        "font-src 'self' cdnjs.cloudflare.com fonts.gstatic.com",
        "frame-src www.linkedin.com disqus.com c.disquscdn.com www.youtube.com player.vimeo.com twitter.com platform.twitter.com syndication.twitter.com omny.fm pastebin.com www.google.com",
        "img-src 'self' c.disquscdn.com referrer.disqus.com syndication.twitter.com platform.twitter.com www.gravatar.com storage.ghost.io *.twimg.com data:",
        "script-src 'self' passwordpurgatory.com c.disquscdn.com disqus.com troyhunt.disqus.com cdnjs.cloudflare.com platform.twitter.com platform.x.com cdn.syndication.twimg.com syndication.twitter.com gist.github.com/troyhunt/ cdn.jsdelivr.net/ghost/ www.googletagmanager.com *.privacymanager.io www.google.com www.gstatic.com static.cloudflareinsights.com ajax.cloudflare.com " + inlineScriptHashes.join(" "),
        "style-src 'self' 'unsafe-inline' c.disquscdn.com cdnjs.cloudflare.com platform.twitter.com ton.twimg.com assets-cdn.github.com github.githubassets.com fonts.googleapis.com",
        "form-action *.twitter.com",
        "media-src 'self'",
        "frame-ancestors 'self' troyhunt.ghost.io",
        "upgrade-insecure-requests",
        "report-uri https://troyhunt.report-uri.com/r/d/csp/enforce"
    ].join("; "),
    "X-Xss-Protection": "1; mode=block; report=https://troyhunt.report-uri.com/r/d/xss/enforce",
    "Referrer-Policy": "no-referrer-when-downgrade",
    "permissions-policy": "accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=(), interest-cohort=()",
    "nel": '{"report_to":"default","max_age":10886400}',
    "report-to": '{"group":"default","max_age":10886400,"endpoints":[{"url":"https://troyhunt.report-uri.com/a/d/g"}],"include_subdomains":true}',
    "expect-ct": "max-age=0, report-uri=https://troyhunt.report-uri.com/r/d/ct/reportOnly"
};

addEventListener('fetch', event => {
    event.respondWith(addHeaders(event.request));
});

async function addHeaders(request) {
    const response = await fetch(request);
    const type = response.headers.get("content-type");
    if (type !== null && type !== "text/html; charset=utf-8") {
        return response;
    }

    const headers = new Headers(response.headers);
    for (const [name, value] of Object.entries(securityHeaders)) {
        headers.set(name, value);
    }
    headers.delete("x-powered-by");

    return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers
    });
}
