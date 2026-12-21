/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't advertise the framework (and its version) in every response via
  // the `X-Powered-By` header — standard hardening with no behavior
  // change, and a few fewer bytes on every request/response.
  poweredByHeader: false,
  // The security section of this very site (SecurityBestPractices) tells
  // visitors to "set strict security headers" — this site wasn't actually
  // sending any. These four are safe, standard hardening with no effect on
  // how the site looks or behaves for a real visitor: they block MIME
  // sniffing, stop the page from being framed by another origin
  // (clickjacking), avoid leaking the full referrer URL cross-origin, and
  // turn off browser APIs (camera/mic/geolocation) this site never uses.
  // A full Content-Security-Policy is deliberately left out of this pass —
  // it would need careful auditing against every inline script/style,
  // video source and the /api/chat fetch to avoid breaking the site, which
  // is a bigger, separate change.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
