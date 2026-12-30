import {onRequestPost} from "./functions/api/contact.js";
import {onRequestGet} from "./functions/api/config.js";

// Keep the static site on GitHub Pages. Only handle the two contact routes.
export default {
  async fetch(request, env) {
    const {pathname} = new URL(request.url);
    const origin = request.headers.get("Origin");
    const headers = {"Cache-Control":"no-store", Vary:"Origin"};
    if (!env.PUBLIC_HOST || origin !== "https://" + env.PUBLIC_HOST)
      return new Response(null,{status:403,headers});
    const method = pathname === "/api/config" ? "GET" : pathname === "/api/contact" ? "POST" : null;
    if (!method) return new Response(null,{status:404,headers});
    headers["Access-Control-Allow-Origin"] = origin;
    if (request.method === "OPTIONS") {
      headers["Access-Control-Allow-Methods"] = method;
      headers["Access-Control-Allow-Headers"] = "Content-Type";
      return new Response(null,{status:204,headers});
    }
    if (method !== request.method) return new Response(null,{status:405,headers});
    // Fail closed on the Worker if Cloudflare did not supply the limiter or client address.
    if (method === "POST" && (!env.ENQUIRY_LIMIT?.limit || !request.headers.get("CF-Connecting-IP")))
      return new Response(null,{status:503,headers});
    const context = {env, request, siteHost:env.PUBLIC_HOST};
    const response = method === "GET" ? onRequestGet(context) : await onRequestPost(context);
    for(const [key,value] of Object.entries(headers)) response.headers.set(key,value);
    return response;
  }
};
