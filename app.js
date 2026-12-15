(function (global) {
  "use strict";

  var SAFE_PROTOCOLS = { "http:": true, "https:": true, "mailto:": true, "tel:": true };
  var YOUTUBE_ID_RE = /^[a-zA-Z0-9_-]{11}$/;
  var PLACEHOLDER_ID_RE = /^(REPLACE|YOUR_|PLACEHOLDER|SAMPLE)/i;

  var PLATFORM_SVGS = {
    youtube:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
    video:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="23 7 16 12 23 17 23 7"></polygon><rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect></svg>',
    pdf:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>',
    form:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"></path><rect x="9" y="3" width="6" height="4" rx="1"></rect><path d="M9 12h6"></path><path d="M9 16h4"></path></svg>',
    calendar:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
    download:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>',
    instagram:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>',
    tiktok:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3z"/></svg>',
    x:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    threads:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12a7 7 0 1 0-2.6 5.45"/><path d="M15 9.5a3.5 3.5 0 1 0-1.5 5.8c1.6 0 2.5-1.1 2.5-2.8v-4"/></svg>',
    facebook:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>',
    linkedin:
      '<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
    whatsapp:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    telegram:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
    discord:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5.67-1.5 1.5-1.5 1.5.67 1.5 1.5zM17 14.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5.67-1.5 1.5-1.5 1.5.67 1.5 1.5z"/><path d="M18.5 5.5A13.8 13.8 0 0 0 15 4.3l-.5 1a12.5 12.5 0 0 0-5 0l-.5-1A13.8 13.8 0 0 0 5.5 5.5C3.3 8.8 2.7 12 3 15.2a14.4 14.4 0 0 0 4.3 2.2l.9-1.4a9.2 9.2 0 0 1-1.4-.7l.3-.3a10.4 10.4 0 0 0 9.8 0l.3.3c-.45.28-.92.51-1.4.7l.9 1.4a14.4 14.4 0 0 0 4.3-2.2c.35-3.7-.6-6.9-2.5-9.7z"/></svg>',
    spotify:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 15c2.5-.8 5.5-.6 7.8.6"/><path d="M7.5 12c3.2-1 6.8-.8 9.6.8"/><path d="M7 9c3.8-1.1 8.1-.9 11.4 1"/></svg>',
    website:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    email:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
    link:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
  };

  var ARROW_SVG =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';

  function sanitizeUrl(rawUrl) {
    if (typeof rawUrl !== "string") return null;
    var trimmed = rawUrl.replace(/[\u0000-\u001f\u007f]/g, "").trim();
    if (!trimmed || trimmed.indexOf("//") === 0) return null;

    var hasScheme = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed);
    if (!hasScheme) {
      // Allow safe relative paths such as "assets/guide.pdf" or "assets/avatar.jpg"
      return trimmed;
    }

    try {
      var parsed = new URL(trimmed);
      if (!SAFE_PROTOCOLS[parsed.protocol]) return null;
      return parsed.toString();
    } catch (_err) {
      return null;
    }
  }

  function parseStartSeconds(rawValue) {
    if (rawValue === null || rawValue === undefined) return 0;
    var str = String(rawValue).trim().toLowerCase();
    if (!str) return 0;
    if (/^\d+s?$/.test(str)) {
      return parseInt(str, 10) || 0;
    }
    var match = str.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
    if (!match) return 0;
    var hours = parseInt(match[1] || "0", 10);
    var mins = parseInt(match[2] || "0", 10);
    var secs = parseInt(match[3] || "0", 10);
    return hours * 3600 + mins * 60 + secs;
  }

  function isUsableVideoId(candidate) {
    if (typeof candidate !== "string") return false;
    var cleaned = candidate.trim();
    if (!YOUTUBE_ID_RE.test(cleaned)) return false;
    if (PLACEHOLDER_ID_RE.test(cleaned)) return false;
    return true;
  }

  function parseYouTubeUrl(rawInput) {
    if (typeof rawInput !== "string") {
      return { videoId: null, startSeconds: 0, canonicalUrl: null };
    }
    var trimmed = rawInput.trim();
    if (!trimmed) {
      return { videoId: null, startSeconds: 0, canonicalUrl: null };
    }

    if (isUsableVideoId(trimmed)) {
      return {
        videoId: trimmed,
        startSeconds: 0,
        canonicalUrl: "https://www.youtube.com/watch?v=" + trimmed,
      };
    }

    var normalized = /^(youtube\.com|www\.youtube\.com|m\.youtube\.com|youtu\.be|music\.youtube\.com)\//i.test(
      trimmed
    )
      ? "https://" + trimmed
      : trimmed;

    var safeUrl = sanitizeUrl(normalized);
    if (!safeUrl) {
      return { videoId: null, startSeconds: 0, canonicalUrl: null };
    }

    var parsed;
    try {
      parsed = new URL(safeUrl);
    } catch (_err) {
      return { videoId: null, startSeconds: 0, canonicalUrl: safeUrl };
    }

    var host = parsed.hostname.toLowerCase().replace(/^www\./, "").replace(/^m\./, "");
    var videoId = null;
    var startSeconds = parseStartSeconds(parsed.searchParams.get("t") || parsed.searchParams.get("start"));

    if (host === "youtu.be") {
      var shortPart = parsed.pathname.split("/").filter(Boolean)[0] || "";
      if (isUsableVideoId(shortPart)) videoId = shortPart;
    } else if (host === "youtube.com" || host === "youtube-nocookie.com" || host === "music.youtube.com") {
      var vParam = parsed.searchParams.get("v");
      if (isUsableVideoId(vParam)) {
        videoId = vParam;
      } else {
        var parts = parsed.pathname.split("/").filter(Boolean);
        if (
          parts.length >= 2 &&
          (parts[0] === "shorts" || parts[0] === "embed" || parts[0] === "live" || parts[0] === "v")
        ) {
          if (isUsableVideoId(parts[1])) videoId = parts[1];
        }
      }
    }

    var canonicalUrl = videoId
      ? "https://www.youtube.com/watch?v=" + videoId + (startSeconds > 0 ? "&t=" + startSeconds + "s" : "")
      : safeUrl;

    return {
      videoId: videoId,
      startSeconds: startSeconds,
      canonicalUrl: canonicalUrl,
    };
  }

  function appendUtmParams(rawUrl, utmSource, utmMedium, utmCampaign) {
    var safeUrl = sanitizeUrl(rawUrl);
    if (!safeUrl) return null;
    if (!/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(safeUrl)) {
      return safeUrl;
    }
    var parsed = new URL(safeUrl);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return safeUrl;
    }
    if (utmSource && !parsed.searchParams.has("utm_source")) {
      parsed.searchParams.set("utm_source", utmSource);
    }
    if (utmMedium && !parsed.searchParams.has("utm_medium")) {
      parsed.searchParams.set("utm_medium", utmMedium);
    }
    if (utmCampaign && !parsed.searchParams.has("utm_campaign")) {
      parsed.searchParams.set("utm_campaign", utmCampaign);
    }
    return parsed.toString();
  }

  function buildDeepLinkPlan(videoId, startSeconds, fallbackHttpsUrl, userAgent) {
    var ua = String(userAgent || "");
    var isAndroid = /Android/i.test(ua);
    var isIOS = /iPhone|iPad|iPod/i.test(ua);

    if (!videoId || (!isAndroid && !isIOS)) {
      return {
        useDeepLink: false,
        platform: isAndroid ? "android" : isIOS ? "ios" : "desktop",
        appUrl: null,
        fallbackUrl: fallbackHttpsUrl,
      };
    }

    if (isIOS) {
      var iosUrl = "youtube://watch?v=" + encodeURIComponent(videoId);
      if (startSeconds > 0) iosUrl += "&t=" + encodeURIComponent(String(startSeconds));
      return {
        useDeepLink: true,
        platform: "ios",
        appUrl: iosUrl,
        fallbackUrl: fallbackHttpsUrl,
      };
    }

    var watchPath = "www.youtube.com/watch?v=" + encodeURIComponent(videoId);
    if (startSeconds > 0) watchPath += "&t=" + encodeURIComponent(String(startSeconds)) + "s";
    var androidIntent =
      "intent://" +
      watchPath +
      "#Intent;package=com.google.android.youtube;scheme=https;S.browser_fallback_url=" +
      encodeURIComponent(fallbackHttpsUrl) +
      ";end";

    return {
      useDeepLink: true,
      platform: "android",
      appUrl: androidIntent,
      fallbackUrl: fallbackHttpsUrl,
    };
  }

  function detectInAppBrowser(userAgent, searchString) {
    var ua = String(userAgent || "");
    var params = new URLSearchParams(String(searchString || ""));
    if (params.get("inapp") === "1") {
      return { isInApp: true, appName: "Instagram" };
    }
    if (/Instagram/i.test(ua)) return { isInApp: true, appName: "Instagram" };
    if (/FBAN|FBAV|FB_IAB/i.test(ua)) return { isInApp: true, appName: "Facebook" };
    if (/BytedanceWebview|TikTok|Musical_ly/i.test(ua)) return { isInApp: true, appName: "TikTok" };
    if (/Line\//i.test(ua)) return { isInApp: true, appName: "Line" };
    if (/Snapchat/i.test(ua)) return { isInApp: true, appName: "Snapchat" };
    return { isInApp: false, appName: null };
  }

  function getInitials(name) {
    var words = String(name || "")
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    if (words.length === 0) return "YT";
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }

  function normalizeLinkGroups(cfg) {
    if (!cfg || typeof cfg !== "object") return [];
    if (Array.isArray(cfg.linkGroups)) {
      return cfg.linkGroups
        .filter(function (g) {
          return g && g.enabled !== false && Array.isArray(g.items);
        })
        .map(function (g, idx) {
          var validItems = g.items.filter(function (item) {
            return item && item.enabled !== false && sanitizeUrl(item.url);
          });
          return {
            id: g.id || "group-" + idx,
            title: g.title || "Links",
            items: validItems,
          };
        })
        .filter(function (g) {
          return g.items.length > 0;
        });
    }

    // Backwards compatibility with flat socialLinks / extraVideos arrays
    var fallbackGroups = [];
    if (Array.isArray(cfg.socialLinks)) {
      var validSocial = cfg.socialLinks.filter(function (item) {
        return item && item.enabled !== false && sanitizeUrl(item.url);
      });
      if (validSocial.length > 0) {
        fallbackGroups.push({
          id: "links",
          title: cfg.socialLinksHeading || "Links",
          items: validSocial.map(function (item) {
            return {
              type: item.type || item.platform || "link",
              label: item.label || item.platform,
              subtitle: item.subtitle || "",
              badge: item.badge || "",
              url: item.url,
              highlight: Boolean(item.highlight),
              download: Boolean(item.download),
            };
          }),
        });
      }
    }
    return fallbackGroups;
  }

  function createTrustedIconElement(svgMarkup) {
    var tpl = document.createElement("template");
    tpl.innerHTML = svgMarkup;
    return tpl.content.firstElementChild;
  }

  function getPlatformIcon(typeOrPlatform) {
    var key = String(typeOrPlatform || "link").toLowerCase();
    var markup = PLATFORM_SVGS[key] || PLATFORM_SVGS.link;
    return createTrustedIconElement(markup);
  }

  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function openExternalLink(url, useNewTab) {
    if (!url) return;
    if (useNewTab) {
      var opened = window.open(url, "_blank", "noopener,noreferrer");
      if (!opened) {
        window.location.href = url;
      }
    } else {
      window.location.href = url;
    }
  }

  function launchYouTubeWithBridge(parsedVideo, fallbackUrl, behavior) {
    if (!behavior || !behavior.enableYouTubeDeepLink || !parsedVideo || !parsedVideo.videoId) {
      openExternalLink(fallbackUrl, behavior && behavior.openLinksInNewTab);
      return;
    }

    var plan = buildDeepLinkPlan(
      parsedVideo.videoId,
      parsedVideo.startSeconds,
      fallbackUrl,
      navigator.userAgent
    );

    if (!plan.useDeepLink || !plan.appUrl) {
      openExternalLink(fallbackUrl, behavior.openLinksInNewTab);
      return;
    }

    var didLeavePage = false;
    function markLeft() {
      if (document.hidden) {
        didLeavePage = true;
      }
    }

    document.addEventListener("visibilitychange", markLeft, { once: true });
    window.addEventListener(
      "pagehide",
      function () {
        didLeavePage = true;
      },
      { once: true }
    );

    window.location.href = plan.appUrl;

    setTimeout(function () {
      if (!didLeavePage && !document.hidden) {
        window.location.href = plan.fallbackUrl;
      }
    }, 950);
  }

  function renderThumbnailFallback(container, labelText) {
    container.textContent = "";
    var fallback = document.createElement("div");
    fallback.className = "video-media__fallback";

    var iconWrap = document.createElement("div");
    iconWrap.style.color = "#ff2e54";
    iconWrap.appendChild(getPlatformIcon("youtube"));

    var title = document.createElement("strong");
    title.textContent = labelText || "YouTube Video Ready";

    var sub = document.createElement("span");
    sub.className = "video-media__fallback-sub";
    sub.textContent = "Set your YouTube URL in config.js or pass ?v=VIDEO_ID in the link.";

    fallback.appendChild(iconWrap);
    fallback.appendChild(title);
    fallback.appendChild(sub);
    container.appendChild(fallback);
  }

  function attachThumbnailWithFallback(imgEl, videoId, customThumbnail, onGiveUp) {
    var safeCustom = sanitizeUrl(customThumbnail);
    if (safeCustom) {
      imgEl.src = safeCustom;
      imgEl.onerror = function () {
        imgEl.onerror = null;
        if (videoId) {
          imgEl.src = "https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg";
        } else if (onGiveUp) {
          onGiveUp();
        }
      };
      return;
    }

    if (!videoId) {
      if (onGiveUp) onGiveUp();
      return;
    }

    imgEl.src = "https://i.ytimg.com/vi/" + videoId + "/maxresdefault.jpg";
    imgEl.onload = function () {
      if (imgEl.naturalWidth && imgEl.naturalWidth <= 120) {
        imgEl.onload = null;
        imgEl.src = "https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg";
      }
    };
    imgEl.onerror = function () {
      if (imgEl.dataset.fallbackTried !== "1") {
        imgEl.dataset.fallbackTried = "1";
        imgEl.src = "https://i.ytimg.com/vi/" + videoId + "/hqdefault.jpg";
      } else if (onGiveUp) {
        onGiveUp();
      }
    };
  }

  function initLandingPage() {
    if (typeof document === "undefined" || !global.SOCIAL_HUB_CONFIG) return;

    var cfg = global.SOCIAL_HUB_CONFIG;
    var query = new URLSearchParams(window.location.search);
    var behavior = cfg.behavior || {};
    var appearance = cfg.appearance || {};

    // In-app browser hint
    var inAppInfo = detectInAppBrowser(navigator.userAgent, window.location.search);
    var inAppBanner = document.getElementById("inapp-banner");
    var inAppText = document.getElementById("inapp-banner-text");
    if (inAppBanner && behavior.showInAppBrowserHint !== false && inAppInfo.isInApp) {
      inAppBanner.hidden = false;
      if (inAppText && inAppInfo.appName) {
        inAppText.textContent =
          "Viewing inside " +
          inAppInfo.appName +
          "? Tap Watch on YouTube for the app, or use ⋯ → Open in Browser for PDFs and forms.";
      }
    }
    var dismissBtn = document.getElementById("dismiss-inapp-btn");
    if (dismissBtn && inAppBanner) {
      dismissBtn.addEventListener("click", function () {
        inAppBanner.hidden = true;
      });
    }

    // Profile rendering
    var profile = cfg.profile || {};
    var profileName = profile.name || "Creator Hub";
    document.title = profileName + " — Videos, PDFs & Links";

    var nameEl = document.getElementById("profile-name");
    if (nameEl) nameEl.textContent = profileName;

    var badgeEl = document.getElementById("profile-badge");
    if (badgeEl && profile.badgeText) {
      badgeEl.textContent = profile.badgeText;
      badgeEl.hidden = false;
    }

    var handleEl = document.getElementById("profile-handle");
    if (handleEl && profile.handle) {
      handleEl.textContent = profile.handle;
      handleEl.hidden = false;
    }

    var bioEl = document.getElementById("profile-bio");
    if (bioEl && profile.bio) {
      bioEl.textContent = profile.bio;
      bioEl.hidden = false;
    }

    var avatarInner = document.getElementById("avatar-inner");
    if (avatarInner) {
      var safeAvatar = sanitizeUrl(profile.avatarUrl);
      if (safeAvatar) {
        if (avatarInner.parentElement) {
          avatarInner.parentElement.classList.add("avatar-wrap--logo");
        }
        var avatarImg = document.createElement("img");
        avatarImg.src = safeAvatar;
        avatarImg.alt = profileName;
        avatarImg.onerror = function () {
          if (avatarInner.parentElement) {
            avatarInner.parentElement.classList.remove("avatar-wrap--logo");
          }
          avatarInner.textContent = getInitials(profileName);
        };
        avatarInner.appendChild(avatarImg);
      } else {
        avatarInner.textContent = getInitials(profileName);
      }
    }

    // Quick social icon strip (compact header icons)
    var quickNav = document.getElementById("quick-socials");
    var quickItems = (cfg.quickSocials || []).filter(function (item) {
      return item && item.enabled !== false && sanitizeUrl(item.url);
    });
    if (quickNav && quickItems.length > 0) {
      quickNav.hidden = false;
      quickItems.forEach(function (item) {
        var kind = (item.type || item.platform || "link").toLowerCase();
        var linkUrl = appendUtmParams(item.url, behavior.utmSource, behavior.utmMedium, "quick_" + kind);
        var pill = document.createElement("a");
        pill.className = "quick-social-pill";
        pill.href = linkUrl;
        pill.setAttribute("aria-label", item.label || kind);
        pill.title = item.label || kind;
        if (behavior.openLinksInNewTab !== false && linkUrl.indexOf("mailto:") !== 0 && linkUrl.indexOf("tel:") !== 0) {
          pill.target = "_blank";
          pill.rel = "noopener noreferrer";
        }
        pill.appendChild(getPlatformIcon(kind));
        quickNav.appendChild(pill);
      });
    }

    // Featured YouTube video (?v=, ?yt=, ?t= overrides)
    var featured = cfg.featuredVideo || {};
    var overrideVideo = query.get("v") || query.get("yt");
    var videoSourceUrl = overrideVideo ? overrideVideo : featured.url;
    var parsedVideo = parseYouTubeUrl(videoSourceUrl);
    var overrideTime = parseStartSeconds(query.get("t"));
    if (overrideTime > 0 && parsedVideo.videoId) {
      parsedVideo.startSeconds = overrideTime;
      parsedVideo.canonicalUrl =
        "https://www.youtube.com/watch?v=" + parsedVideo.videoId + "&t=" + overrideTime + "s";
    }
    var featuredSection = document.getElementById("video-spotlight");

    if (featuredSection && (featured.enabled !== false || overrideVideo)) {
      featuredSection.hidden = false;

      var overrideTitle = query.get("title");
      var overrideDesc = query.get("desc");
      var videoTitle = (overrideTitle || featured.title || "Watch the Full Video on YouTube").slice(0, 140);
      var videoDesc = (overrideDesc || featured.description || "").slice(0, 260);

      var titleEl = document.getElementById("video-title");
      if (titleEl) titleEl.textContent = videoTitle;

      var descEl = document.getElementById("video-desc");
      if (descEl && videoDesc) {
        descEl.textContent = videoDesc;
        descEl.hidden = false;
      }

      var rawTargetUrl = parsedVideo.canonicalUrl || sanitizeUrl(featured.url) || "https://www.youtube.com";
      var outboundVideoUrl = appendUtmParams(
        rawTargetUrl,
        behavior.utmSource,
        behavior.utmMedium,
        "featured_video"
      );

      var watchBtn = document.getElementById("watch-yt-btn");
      var watchLabel = document.getElementById("watch-yt-label");
      if (watchLabel && featured.ctaText) watchLabel.textContent = featured.ctaText;

      if (watchBtn && outboundVideoUrl) {
        watchBtn.href = outboundVideoUrl;
        if (behavior.openLinksInNewTab !== false) {
          watchBtn.target = "_blank";
          watchBtn.rel = "noopener noreferrer";
        }
        watchBtn.addEventListener("click", function (event) {
          if (parsedVideo.videoId && behavior.enableYouTubeDeepLink !== false) {
            var plan = buildDeepLinkPlan(
              parsedVideo.videoId,
              parsedVideo.startSeconds,
              outboundVideoUrl,
              navigator.userAgent
            );
            if (plan.useDeepLink) {
              event.preventDefault();
              launchYouTubeWithBridge(parsedVideo, outboundVideoUrl, behavior);
            }
          }
        });
      }

      var videoHint = document.getElementById("video-hint");
      if (videoHint && parsedVideo.videoId) {
        videoHint.textContent = "Smart redirect: opens the YouTube app on mobile when available.";
        videoHint.hidden = false;
      }

      var mediaBox = document.getElementById("video-media");
      if (mediaBox) {
        function renderPoster() {
          mediaBox.textContent = "";
          var posterLink = document.createElement("a");
          posterLink.className = "video-media__poster";
          posterLink.href = outboundVideoUrl || "#";
          posterLink.setAttribute("aria-label", "Watch " + videoTitle + " on YouTube");
          if (behavior.openLinksInNewTab !== false) {
            posterLink.target = "_blank";
            posterLink.rel = "noopener noreferrer";
          }
          posterLink.addEventListener("click", function (event) {
            if (parsedVideo.videoId && behavior.enableYouTubeDeepLink !== false) {
              var plan = buildDeepLinkPlan(
                parsedVideo.videoId,
                parsedVideo.startSeconds,
                outboundVideoUrl,
                navigator.userAgent
              );
              if (plan.useDeepLink) {
                event.preventDefault();
                launchYouTubeWithBridge(parsedVideo, outboundVideoUrl, behavior);
              }
            }
          });

          if (parsedVideo.videoId || sanitizeUrl(featured.customThumbnail)) {
            var thumb = document.createElement("img");
            thumb.className = "video-media__img";
            thumb.alt = videoTitle;
            attachThumbnailWithFallback(
              thumb,
              parsedVideo.videoId,
              featured.customThumbnail,
              function () {
                renderThumbnailFallback(posterLink, videoTitle);
              }
            );
            posterLink.appendChild(thumb);

            var scrim = document.createElement("div");
            scrim.className = "video-media__scrim";
            posterLink.appendChild(scrim);

            var orb = document.createElement("span");
            orb.className = "play-orb";
            orb.appendChild(
              createTrustedIconElement(
                '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="8 5 19 12 8 19 8 5"></polygon></svg>'
              )
            );
            posterLink.appendChild(orb);
          } else {
            renderThumbnailFallback(posterLink, videoTitle);
          }

          var badgesRow = document.createElement("div");
          badgesRow.className = "video-media__badges";

          var eyebrowPill = document.createElement("span");
          eyebrowPill.className = "video-pill video-pill--live";
          eyebrowPill.textContent = featured.eyebrow || "WATCH FULL YOUTUBE VIDEO";
          badgesRow.appendChild(eyebrowPill);

          if (featured.duration) {
            var durPill = document.createElement("span");
            durPill.className = "video-pill";
            durPill.textContent = featured.duration;
            badgesRow.appendChild(durPill);
          }

          posterLink.appendChild(badgesRow);
          mediaBox.appendChild(posterLink);
        }

        renderPoster();

        var previewBtn = document.getElementById("preview-yt-btn");
        if (previewBtn && parsedVideo.videoId && featured.allowInlinePreview !== false) {
          var isInlineActive = false;
          previewBtn.hidden = false;
          previewBtn.addEventListener("click", function () {
            isInlineActive = !isInlineActive;
            if (isInlineActive) {
              mediaBox.textContent = "";
              var iframe = document.createElement("iframe");
              var startQuery = parsedVideo.startSeconds > 0 ? "&start=" + parsedVideo.startSeconds : "";
              iframe.src =
                "https://www.youtube-nocookie.com/embed/" +
                encodeURIComponent(parsedVideo.videoId) +
                "?autoplay=1&rel=0" +
                startQuery;
              iframe.title = videoTitle;
              iframe.allow =
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
              iframe.allowFullscreen = true;
              mediaBox.appendChild(iframe);
              previewBtn.lastElementChild.textContent = "Show Thumbnail";
            } else {
              renderPoster();
              previewBtn.lastElementChild.textContent = "Preview Here";
            }
          });
        }
      }
    }

    // Multi-purpose link groups + Category filter bar
    var groups = normalizeLinkGroups(cfg);
    var filterBar = document.getElementById("category-filter-bar");
    var groupsContainer = document.getElementById("link-groups-container");
    var activeFilter = query.get("cat") || "all";

    function renderGroupVisibility(selectedId) {
      if (!groupsContainer) return;
      var sections = groupsContainer.querySelectorAll(".section-block");
      sections.forEach(function (sec) {
        sec.hidden = selectedId !== "all" && sec.dataset.groupId !== selectedId;
      });
      if (filterBar) {
        var pills = filterBar.querySelectorAll(".filter-pill");
        pills.forEach(function (btn) {
          var isCurrent = btn.dataset.filterId === selectedId;
          btn.classList.toggle("is-active", isCurrent);
          btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
        });
      }
    }

    if (filterBar && groups.length > 1 && appearance.showCategoryFilter !== false) {
      filterBar.hidden = false;

      var allBtn = document.createElement("button");
      allBtn.type = "button";
      allBtn.className = "filter-pill";
      allBtn.dataset.filterId = "all";
      allBtn.textContent = "All Links";
      allBtn.addEventListener("click", function () {
        renderGroupVisibility("all");
      });
      filterBar.appendChild(allBtn);

      groups.forEach(function (group) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "filter-pill";
        btn.dataset.filterId = group.id;
        btn.textContent = group.title;
        btn.addEventListener("click", function () {
          renderGroupVisibility(group.id);
        });
        filterBar.appendChild(btn);
      });
    }

    if (groupsContainer && groups.length > 0) {
      groups.forEach(function (group) {
        var section = document.createElement("section");
        section.className = "section-block";
        section.dataset.groupId = group.id;
        section.setAttribute("aria-label", group.title);

        var header = document.createElement("div");
        header.className = "section-header";

        var heading = document.createElement("h2");
        heading.className = "section-title";
        heading.textContent = group.title;

        var count = document.createElement("span");
        count.className = "section-count";
        count.textContent = group.items.length + (group.items.length === 1 ? " link" : " links");

        header.appendChild(heading);
        header.appendChild(count);

        var stack = document.createElement("div");
        stack.className = "links-stack";

        group.items.forEach(function (item) {
          var kind = (item.type || item.platform || "link").toLowerCase();
          var isYouTubeKind = kind === "youtube" || kind === "video";
          var parsedItemVideo = isYouTubeKind ? parseYouTubeUrl(item.url) : { videoId: null };
          var baseHref = parsedItemVideo.canonicalUrl || item.url;
          var href = appendUtmParams(
            baseHref,
            behavior.utmSource,
            behavior.utmMedium,
            group.id || kind
          );

          var card = document.createElement("a");
          card.className = "link-card" + (item.highlight ? " link-card--highlight" : "");
          card.setAttribute("data-type", kind);
          card.href = href;

          var isDirectDownload = Boolean(item.download) && (kind === "pdf" || kind === "download");
          if (isDirectDownload) {
            card.setAttribute("download", "");
          } else if (
            behavior.openLinksInNewTab !== false &&
            href.indexOf("mailto:") !== 0 &&
            href.indexOf("tel:") !== 0
          ) {
            card.target = "_blank";
            card.rel = "noopener noreferrer";
          }

          if (parsedItemVideo.videoId && behavior.enableYouTubeDeepLink !== false) {
            card.addEventListener("click", function (event) {
              var plan = buildDeepLinkPlan(
                parsedItemVideo.videoId,
                parsedItemVideo.startSeconds,
                href,
                navigator.userAgent
              );
              if (plan.useDeepLink) {
                event.preventDefault();
                launchYouTubeWithBridge(parsedItemVideo, href, behavior);
              }
            });
          }

          if (parsedItemVideo.videoId) {
            var thumbWrap = document.createElement("div");
            thumbWrap.className = "link-card__thumb";
            var thumbImg = document.createElement("img");
            thumbImg.alt = item.label || "YouTube video";
            thumbImg.loading = "lazy";
            attachThumbnailWithFallback(thumbImg, parsedItemVideo.videoId, "", function () {
              thumbWrap.remove();
            });
            thumbWrap.appendChild(thumbImg);
            card.appendChild(thumbWrap);
          } else {
            var iconBox = document.createElement("div");
            iconBox.className = "link-card__icon";
            iconBox.setAttribute("data-platform", kind);
            iconBox.appendChild(getPlatformIcon(kind));
            card.appendChild(iconBox);
          }

          var body = document.createElement("div");
          body.className = "link-card__body";

          var top = document.createElement("div");
          top.className = "link-card__top";

          var label = document.createElement("span");
          label.className = "link-card__label";
          label.textContent = item.label || kind;
          top.appendChild(label);

          if (item.badge) {
            var badge = document.createElement("span");
            badge.className = "link-card__badge";
            badge.setAttribute("data-type", kind);
            badge.textContent = item.badge;
            top.appendChild(badge);
          }

          body.appendChild(top);

          if (item.subtitle) {
            var sub = document.createElement("p");
            sub.className = "link-card__sub";
            sub.textContent = item.subtitle;
            body.appendChild(sub);
          }

          var arrow = document.createElement("span");
          arrow.className = "link-card__arrow";
          arrow.appendChild(createTrustedIconElement(ARROW_SVG));

          card.appendChild(body);
          card.appendChild(arrow);
          stack.appendChild(card);
        });

        section.appendChild(header);
        section.appendChild(stack);
        groupsContainer.appendChild(section);
      });

      var hasFilterMatch =
        activeFilter === "all" ||
        groups.some(function (g) {
          return g.id === activeFilter;
        });
      renderGroupVisibility(hasFilterMatch ? activeFilter : "all");
    }

    // Footer & Share Actions
    var footerCfg = cfg.footer || {};
    var footerNote = document.getElementById("footer-note");
    if (footerNote) {
      footerNote.textContent = footerCfg.note || profileName;
    }

    function copyPageLink() {
      var shareUrl = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(shareUrl)
          .then(function () {
            showToast("Link copied to clipboard!");
          })
          .catch(function () {
            showToast("Copy from your browser address bar");
          });
      } else {
        showToast("Copy from your browser address bar");
      }
    }

    var shareBtn = document.getElementById("share-page-btn");
    if (shareBtn) {
      shareBtn.addEventListener("click", function () {
        if (navigator.share) {
          navigator
            .share({
              title: profileName,
              text: "Videos, PDFs, forms & links:",
              url: window.location.href,
            })
            .catch(function () {
              // Canceled share sheet
            });
        } else {
          copyPageLink();
        }
      });
    }

    var copyFooterBtn = document.getElementById("copy-link-footer-btn");
    if (copyFooterBtn && footerCfg.showShareButton !== false) {
      copyFooterBtn.hidden = false;
      copyFooterBtn.addEventListener("click", copyPageLink);
    }
  }

  var exported = {
    sanitizeUrl: sanitizeUrl,
    parseStartSeconds: parseStartSeconds,
    isUsableVideoId: isUsableVideoId,
    parseYouTubeUrl: parseYouTubeUrl,
    appendUtmParams: appendUtmParams,
    buildDeepLinkPlan: buildDeepLinkPlan,
    detectInAppBrowser: detectInAppBrowser,
    getInitials: getInitials,
    normalizeLinkGroups: normalizeLinkGroups,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = exported;
  } else {
    global.SocialHubUtils = exported;
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initLandingPage);
    } else {
      initLandingPage();
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
