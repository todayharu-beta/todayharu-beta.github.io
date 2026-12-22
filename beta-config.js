// Add only a dedicated beta hostname here, never the production hostname.
self.HARU_BETA_HOSTS = ["localhost", "127.0.0.1", "todayharu-beta.github.io"];
self.HARU_BETA_ALLOWED = function(loc) {
 return loc.hostname !== "todayharu-app.github.io" && self.HARU_BETA_HOSTS.includes(loc.hostname) && (loc.protocol === "https:" || ["localhost","127.0.0.1"].includes(loc.hostname));
};

(self.haruBuilds ??= {})["beta-config"] = "v070a-budget1";
