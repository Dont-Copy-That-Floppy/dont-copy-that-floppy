export default {
  async fetch(request) {
    const now = Math.floor(Date.now() / 1000);
    const hexEpoch = "0x" + now.toString(16).toUpperCase();
    const colo = request.cf?.colo || "EDGE";
    const nonce = crypto.randomUUID().slice(0, 8).toUpperCase();

    // Synthesize 28 deterministic-per-request spectrum bars
    const bars = Array.from({ length: 28 }, (_, i) => {
      const h = 6 + ((now * (i + 7) * 31) % 24);
      const y = 32 - h;
      const color = i % 4 === 0 ? "#00F0FF" : "#D4AF37";
      return `<rect x="${632 + i * 7.5}" y="${y}" width="4" height="${h}" fill="${color}" opacity="0.85"/>`;
    }).join("");

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 44" width="860" height="44" fill="none">
      <rect width="860" height="44" rx="6" fill="#080A10" stroke="#D4AF37" stroke-opacity="0.35"/>
      <circle cx="20" cy="22" r="4" fill="#00F0FF">
        <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite"/>
      </circle>
      <text x="34" y="26" fill="#D4AF37" font-family="ui-monospace, Menlo, monospace" font-size="11" letter-spacing="1.4">
        LIVE EDGE STREAM // POP:${colo} // EPOCH:${hexEpoch} // NONCE:${nonce}
      </text>
      ${bars}
    </svg>`;

    return new Response(svg, {
      headers: {
        "Content-Type": "image/svg+xml; charset=utf-8",
        "Cache-Control": "no-cache, no-store, must-revalidate, max-age=0",
        Pragma: "no-cache",
        Expires: "0",
      },
    });
  },
};
