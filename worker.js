const ptCountries = new Set(["BR", "PT", "AO", "MZ", "CV", "GW", "ST", "TL", "MO"]);
const esCountries = new Set(["ES", "MX", "AR", "CO", "CL", "PE", "VE", "UY", "PY", "BO", "EC", "CR", "CU", "DO", "GT", "HN", "NI", "PA", "PR", "SV", "GQ"]);

function fromLanguage(header) {
  if (!header) return null;
  for (const part of header.split(",")) {
    const base = part.trim().split(";")[0].toLowerCase().split("-")[0];
    if (base === "es" || base === "pt" || base === "en") return base;
  }
  return null;
}

function fromCountry(country) {
  if (ptCountries.has(country)) return "pt";
  if (esCountries.has(country)) return "es";
  return "pt"; // default locale
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      const locale = fromLanguage(request.headers.get("accept-language")) ?? fromCountry(request.cf?.country);
      return Response.redirect(new URL(`/${locale}${url.search}`, url).toString(), 302);
    }
    return env.ASSETS.fetch(request);
  },
};
