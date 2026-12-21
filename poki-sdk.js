
PokiSDK = function() {
    // ***** INIT *****
    this.init = function() {
        return Promise.resolve(true);
    };

    this.initWithVideoHB = function() {
        return Promise.resolve(true);
    };

    // ***** URL / DEVICE *****
    this.getURLParam = function(name) {
        return "";
    };

    this.getLanguage = function() {
        return (navigator.language || "en").split("-")[0].toLowerCase();
    };

    this.getDeviceInfo = function() {
        return { category: "desktop" };
    };

    this.isAdBlocked = function() {
        return false;
    };

    // ***** LOADING *****
    this.gameLoadingStart = function() {};
    this.gameLoadingProgress = function(progress) {};
    this.gameLoadingFinished = function() {};
    this.gameInteractive = function() {};

    // ***** GAME CONTROL *****
    this.gameplayStart = function() {};
    this.gameplayStop = function() {};
    this.happyTime = function(scale) {};

    // ***** ADS *****
    this.commercialBreak = function() {
        return Promise.resolve(true);
    };

    this.rewardedBreak = function() {
        return Promise.resolve(false);
    };

    this.displayAd = function(container, onStart, onEnd, onComplete) {
        if (typeof onComplete === "function") onComplete(true);
        if (typeof onEnd === "function") onEnd();
    };

    this.destroyAd = function() {};
    this.muteAd = function() {};

    // ***** ANALYTICS *****
    this.measure = function(category, action, label, data) {};
    this.captureError = function(error) {};
    this.customEvent = function() {};
    this.logError = function() {};
    this.enableEventTracking = function() {};

    // ***** PLAYER *****
    this.getUser = function() {
        return Promise.resolve(null);
    };

    this.getToken = function() {
        return Promise.resolve(null);
    };

    this.login = function() {
        return Promise.resolve(null);
    };

    this.setPlayerAge = function(age) {};

    // ***** LEADERBOARDS *****
    this.getLeaderboard = function() {
        return Promise.resolve(null);
    };

    this.getLeaderboardTop = function() {
        return Promise.resolve([]);
    };

    this.getLeaderboardMe = function() {
        return Promise.resolve(null);
    };

    this.showLeaderboard = function() {};

    this.sendHighscore = function() {};

    // ***** SCREENSHOT / SHARING *****
    this.generateScreenshot = function() {
        return Promise.resolve(null);
    };

    this.shareableURL = function() {
        return Promise.reject(new Error("Poki unavailable"));
    };

    // ***** DEBUG *****
    this.setDebug = function() {};
    this.setDebugTouchOverlayController = function() {};
    this.setLogging = function() {};

    // ***** PLAYTEST *****
    this.setPlaytestCanvas = function() {};
    this.playtestSetCanvas = function() {};
    this.playtestCaptureHtmlOnce = function() {};
    this.playtestCaptureHtmlForce = function() {};
    this.playtestCaptureHtmlOn = function() {};
    this.playtestCaptureHtmlOff = function() {};

    // ***** OTHER *****
    this.roundStart = function() {};
    this.roundEnd = function() {};
    this.openExternalLink = function(url) {
        if (url) window.open(url, "_blank", "noopener");
    };
    this.updateGameAndReload = function() {};
    this.movePill = function() {};
};

PokiSDK = new PokiSDK();
window.PokiSDK = PokiSDK;
