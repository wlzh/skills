/**
 * reauth.ts — 交互式重新授权：刷新令牌失效（invalid_grant）时使用。
 * 运行后按提示在浏览器完成 Google 登录授权，令牌自动写回 .youtube-token.json。
 */
import { authenticate } from "./authenticate";

(async () => {
  const { oauth2Client } = await authenticate(true);
  const creds = oauth2Client.credentials;
  console.log("\n=== Re-auth complete ===");
  console.log("expiry_date:", creds.expiry_date ? new Date(creds.expiry_date).toISOString() : "unknown");
  console.log("refresh_token present:", Boolean(creds.refresh_token));
  process.exit(0);
})().catch((err) => {
  console.error("Re-auth failed:", err instanceof Error ? err.message : String(err));
  process.exit(1);
});
