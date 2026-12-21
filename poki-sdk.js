
(() => {
    "use strict";

    const noop = () => {};
    const resolved = value => Promise.resolve(value);
    const rejected = () => Promise.reject(new Error("Poki services unavailable"));

    window.PokiSDK = {
        init: () => resolved(true),
        initWithVideoHB: () => resolved(true),

        commercialBreak: () => resolved(true),
        rewardedBreak: () => resolved(false),

        displayAd: (container, onStart, onEnd, onComplete) => {
            if (typeof onStart === "function") onStart();
            if (typeof onEnd === "function") onEnd();
            if (typeof onComplete === "function") onComplete(true);
        },
        destroyAd: noop,

        getLeaderboard: () => resolved(null),
        shareableURL: () => rejected(),

        getURLParam: name => {
            const params = new URLSearchParams(location.search);
            return params.get("gd" + name) || params.get(name) || "";
        },

        getLanguage: () =>
            (navigator.language || "en").toLowerCase().split("-")[0],

        getDeviceInfo: () => ({
            category: /tablet|ipad/i.test(navigator.userAgent)
                ? "tablet"
                : /mobile|android|iphone/i.test(navigator.userAgent)
                    ? "mobile"
                    : "desktop"
        }),

        isAdBlocked: () => false,

        getUser: () => resolved(null),
        getToken: () => resolved(null),
        login: () => resolved(null),

        generateScreenshot: () => resolved(null),
        getLeaderboardTop: () => resolved([]),
        getLeaderboardMe: () => resolved(null),

        captureError: noop,
        customEvent: noop,
        gameInteractive: noop,
        gameLoadingFinished: noop,
        gameLoadingProgress: noop,
        gameLoadingStart: noop,
        gameplayStart: noop,
        gameplayStop: noop,
        happyTime: noop,
        logError: noop,
        muteAd: noop,
        roundEnd: noop,
        roundStart: noop,
        sendHighscore: noop,
        setDebug: noop,
        setDebugTouchOverlayController: noop,
        setLogging: noop,
        setPlayerAge: noop,
        setPlaytestCanvas: noop,
        enableEventTracking: noop,
        openExternalLink: noop,
        updateGameAndReload: noop,
        playtestSetCanvas: noop,
        playtestCaptureHtmlOnce: noop,
        playtestCaptureHtmlForce: noop,
        playtestCaptureHtmlOn: noop,
        playtestCaptureHtmlOff: noop,
        movePill: noop,
        showLeaderboard: noop,

        measure: noop
    };
})();
