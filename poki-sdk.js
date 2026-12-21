
document.xURL = "https://poki.com/";

if (typeof consoleLog == 'undefined') {
    consoleLog = console.log;
}

var originalEval = eval;
eval = function() {
    arguments[0] = arguments[0].replace("aHR0cHM6Ly9wb2tpLmNvbS9zaXRlbG9jaw==", "I3ViZzIzNQ==");
    arguments[0] = arguments[0].replace("'location'", "'xlocation'");
    arguments[0] = arguments[0].replace("] = _0x3296f7;", "]==_0x3296f7;");
    arguments[0] = arguments[0].replace("] = window[_0xcdc9(", "]==window[_0xcdc9(");
    return originalEval.apply(this, arguments);
};

navigator.sendBeacon = function() {
    consoleLog("--fx--navigator.sendBeacon--", arguments);
};

WebSocket = function() {};

xlocation = new Proxy(location, {
    get: function(target, property, receiver) {
        consoleLog("--fx--xlocation--get--property--", property);
        let targetObj = target[property];

        if (typeof targetObj == "function") {
            return (...args) => target[property].apply(target, args);
        } else {
            if (property == "host" || property == "hostname") return "localhost";
            if (property == "href") return "https://localhost/";
            if (property == "origin") return "https://localhost/";
            return targetObj;
        }
    },
    set: function(target, property, receiver) {
        consoleLog("--fx--xlocation--set--property--", property, receiver);
        return true;
    }
});

xwindow = new Proxy(window, {
    get: function(target, property, receiver) {
        if (typeof target[property] == "function") {
            return (...args) => target[property].apply(target, args);
        } else {
            if (property == "location") return target["xlocation"];
            return target[property];
        }
    }
});

PokiSDK = function() {
    function loadJS(FILE_URL, callback) {
        let scriptEle = document.createElement("script");
        scriptEle.setAttribute("src", FILE_URL);
        scriptEle.setAttribute("type", "text/javascript");
        scriptEle.setAttribute("async", true);
        document.body.appendChild(scriptEle);

        scriptEle.addEventListener("load", () => {
            consoleLog("--fx--PokiSDK--loadJS Done--");
            if (callback) callback(true);
        });

        scriptEle.addEventListener("error", () => {
            consoleLog("--fx--PokiSDK--loadJS Error--");
            if (callback) callback(false);
        });
    }

    this.getURLParam = function(name) {
        return "";
    };

    this.init = function() {
        return Promise.resolve("InitDone");
    };

    this.setDebug = function(debug) {
        consoleLog("--fx--PokiSDK--setDebug--", debug);
    };

    this.setDebugTouchOverlayController = function(debug) {
        consoleLog("--fx--PokiSDK--setDebugTouchOverlayController--", debug);
    };

    this.isAdBlocked = function() {
        consoleLog("--fx--PokiSDK--isAdBlocked--");
        return false;
    };

    this.happyTime = function(scale) {
        consoleLog("--fx--PokiSDK--happyTime--", scale);
    };

    this.gameLoadingStart = function() {
        consoleLog("--fx--PokiSDK--gameLoadingStart--");
    };

    this.gameLoadingProgress = function(progress) {
        consoleLog("--fx--PokiSDK--gameLoadingProgress--", progress);
    };

    this.gameLoadingFinished = function() {
        consoleLog("--fx--PokiSDK--gameLoadingFinished--");
    };

    this.gameInteractive = function() {
        consoleLog("--fx--PokiSDK--gameInteractive--");
    };

    this.gameplayStart = function() {
        consoleLog("--fx--PokiSDK--gameplayStart--");
    };

    this.gameplayStop = function() {
        consoleLog("--fx--PokiSDK--gameplayStop--");
    };

    this.commercialBreak = function() {
        consoleLog("--fx--PokiSDK--commercialBreak--");
        return Promise.resolve(true);
    };

    this.rewardedBreak = function() {
        consoleLog("--fx--PokiSDK--rewardedBreak--");
        return Promise.resolve(true);
    };

    this.displayAd = function() {
        consoleLog("--fx--PokiSDK--displayAd--", arguments);
    };

    this.destroyAd = function() {
        consoleLog("--fx--PokiSDK--destroyAd--", arguments);
    };

    this.measure = function(category, what, action, data) {
        consoleLog("--fx--PokiSDK--measure--", category, what, action, data);
    };

    this.captureError = function() {
        consoleLog("--fx--PokiSDK--captureError--", arguments);
    };

    this.logError = function() {
        consoleLog("--fx--PokiSDK--logError--", arguments);
    };

    this.customEvent = function() {
        consoleLog("--fx--PokiSDK--customEvent--", arguments);
    };

    this.roundStart = function() {
        consoleLog("--fx--PokiSDK--roundStart--", arguments);
    };

    this.roundEnd = function() {
        consoleLog("--fx--PokiSDK--roundEnd--", arguments);
    };

    this.sendHighscore = function() {
        consoleLog("--fx--PokiSDK--sendHighscore--", arguments);
    };

    this.getLeaderboard = function() {
        return Promise.resolve([]);
    };

    this.getLeaderboardTop = function() {
        return Promise.resolve([]);
    };

    this.getLeaderboardMe = function() {
        return Promise.resolve(null);
    };

    this.shareableURL = function() {
        return Promise.resolve("");
    };

    this.getLanguage = function() {
        return (navigator.language || "en").split("-")[0];
    };

    this.getDeviceInfo = function() {
        return { category: "desktop" };
    };

    this.getUser = function() {
        return Promise.resolve(null);
    };

    this.getToken = function() {
        return Promise.resolve("");
    };

    this.login = function() {
        return Promise.resolve(null);
    };

    this.generateScreenshot = function() {
        return Promise.resolve("");
    };

    this.openExternalLink = function() {
        consoleLog("--fx--PokiSDK--openExternalLink--", arguments);
    };

    this.setLogging = function() {};
    this.setPlayerAge = function() {};
    this.enableEventTracking = function() {};
    this.muteAd = function() {};
    this.showLeaderboard = function() {};
};

PokiSDK.prototype.initWithVideoHB = function() {
    consoleLog("--fx--PokiSDK--initWithVideoHB--");
    return Promise.resolve("");
};

PokiSDK.prototype.customEvent = function() {
    consoleLog("--fx--PokiSDK--customEvent--");
};

PokiSDK = new PokiSDK();
window.PokiSDK = PokiSDK;
