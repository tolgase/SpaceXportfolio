/** @type {import('next').NextConfig} */
const nextConfig = {
  // Don't advertise the framework (and its version) in every response via
  // the `X-Powered-By` header — standard hardening with no behavior
  // change, and a few fewer bytes on every request/response.
  poweredByHeader: false,
}

module.exports = nextConfig
