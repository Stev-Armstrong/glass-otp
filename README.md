# Glass OTP

A standalone HTML, CSS, and JavaScript demo of a glass-style OTP screen. Open
`index.html` in a browser and enter or paste `5656`. The four digits move into
a diamond while verification runs, then give way to a green success state.
The demo also supports incorrect-code feedback, a resend countdown, and replay.

The fixed code runs entirely in the browser for demonstration. A real OTP
flow requires a server-side verifier, a code delivery mechanism, expiration,
and rate limits.
