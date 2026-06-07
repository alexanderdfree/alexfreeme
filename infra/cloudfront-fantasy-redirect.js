// CloudFront Function (viewer-request) — attach to the default cache behavior of the
// alexfree.me distribution. Issues a 301 from /fantasy(/*) to the Fantasy app's subdomain.
// Deploy: create a CloudFront Function with this code, publish it, and associate it as a
// viewer-request function. See parent_site_design.md §3.4.
function handler(event) {
  var uri = event.request.uri;
  if (uri === '/fantasy' || uri.startsWith('/fantasy/')) {
    return {
      statusCode: 301,
      statusDescription: 'Moved Permanently',
      headers: { location: { value: 'https://fantasy.alexfree.me' } }
    };
  }
  return event.request;
}
