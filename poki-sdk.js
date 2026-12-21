
document.xURL = "https://poki.com/";

if (typeof consoleLog == "undefined") {
    consoleLog = console.log;
}

var originalEval = eval;

eval = function () {
    arguments[0] = arguments[0].replace(
        "aHR0cHM6Ly9wb2tpLmNvbS9zaXRlbG9jaw==",
        "I3ViZzIzNQ=="
    );

    arguments[0] = arguments[0].replace("'location'", "'xlocation'");
    arguments[0] = arguments[0].replace("] = _0x3296f7;", "]==_0x3296f7;");
    arguments[0] = arguments[0].replace("] = window[_0xcdc9(", "]==window[_0xcdc9(");

    return originalEval.apply(this, arguments);
};

navigator.sendBeacon = function () {
    consoleLog("--fx--navigator.sendBeacon--", arguments);
};

WebSocket = function () {};

xlocation = new Proxy(location, {
    get: function (target, property, receiver) {
        consoleLog("--fx--xlocation--get--property--", property);

        let targetObj = target[property];

        if (typeof targetObj == "function") {
            return (...args) => target[property].apply(target, args);
        } else {
            if (property == "host" || property == "hostname") {
                return "localhost";
            }

            if (property == "href") {
                return "https://localhost/";
            }

            if (property == "origin") {
                return "https://localhost/";
            }

            return targetObj;
        }
    },

    set: function (target, property, receiver) {
        consoleLog("--fx--xlocation--set--property--", property, receiver);
        return true;
    }
});

xwindow = new Proxy(window, {
    get: function (target, property, receiver) {
        if (typeof target[property] == "function") {
            return (...args) => target[property].apply(target, args);
        } else {
            if (property == "location") {
                return target["xlocation"];
            }

            return target[property];
        }
    }
});

PokiSDK = function () {
    // ***** UTILS *****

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

    this.getURLParam = function (name) {
        return "";
    };

    // ***** INIT *****

    this.init = function () {
        return Promise.resolve("InitDone");
    };

    this.initWithVideoHB = function () {
        consoleLog("--fx--PokiSDK--initWithVideoHB--");
        return Promise.resolve("");
    };

    this.setDebug = function (debug) {
        consoleLog("--fx--PokiSDK--setDebug--", debug);
    };

    this.setDebugTouchOverlayController = function (debug) {
        consoleLog("--fx--PokiSDK--setDebugTouchOverlayController--", debug);
    };

    this.setLogging = function () {
        consoleLog("--fx--PokiSDK--setLogging--", arguments);
    };

    this.isAdBlocked = function () {
        consoleLog("--fx--PokiSDK--isAdBlocked--");
        return false;
    };

    this.happyTime = function (scale) {
        consoleLog("--fx--PokiSDK--happyTime--", scale);
    };

    // ***** LOADING *****

    this.gameLoadingStart = function () {
        consoleLog("--fx--PokiSDK--gameLoadingStart--");
    };

    this.gameLoadingProgress = function (progress) {
        consoleLog("--fx--PokiSDK--gameLoadingProgress--", progress);
    };

    this.gameLoadingFinished = function () {
        consoleLog("--fx--PokiSDK--gameLoadingFinished--");
    };

    // ***** GAME CONTROL *****

    this.gameInteractive = function () {
        consoleLog("--fx--PokiSDK--gameInteractive--", arguments);
    };

    this.gameplayStart = function () {
        consoleLog("--fx--PokiSDK--gameplayStart--");
    };

    this.gameplayStop = function () {
        consoleLog("--fx--PokiSDK--gameplayStop--");
    };

    this.roundStart = function () {
        consoleLog("--fx--PokiSDK--roundStart--", arguments);
    };

    this.roundEnd = function () {
        consoleLog("--fx--PokiSDK--roundEnd--", arguments);
    };

    // ***** ADS CONTROL *****

    this.commercialBreak = function () {
        consoleLog("--fx--PokiSDK--commercialBreak--", arguments);
        return Promise.resolve(true);
    };

    this.rewardedBreak = function () {
        consoleLog("--fx--PokiSDK--rewardedBreak--", arguments);
        return Promise.resolve(true);
    };

    this.displayAd = function () {
        consoleLog("--fx--PokiSDK--displayAd--", arguments);

        let args = arguments;

        if (typeof args[3] == "function") {
            args[3](true);
        }

        if (typeof args[2] == "function") {
            args[2]();
        }
    };

    this.destroyAd = function () {
        consoleLog("--fx--PokiSDK--destroyAd--", arguments);
    };

    this.muteAd = function () {
        consoleLog("--fx--PokiSDK--muteAd--", arguments);
    };

    // ***** LEADERBOARDS *****

    this.getLeaderboard = function () {
        consoleLog("--fx--PokiSDK--getLeaderboard--", arguments);
        return Promise.resolve();
    };

    this.getLeaderboardTop = function () {
        consoleLog("--fx--PokiSDK--getLeaderboardTop--", arguments);
        return Promise.resolve();
    };

    this.getLeaderboardMe = function () {
        consoleLog("--fx--PokiSDK--getLeaderboardMe--", arguments);
        return Promise.resolve();
    };

    this.showLeaderboard = function () {
        consoleLog("--fx--PokiSDK--showLeaderboard--", arguments);
    };

    this.sendHighscore = function () {
        consoleLog("--fx--PokiSDK--sendHighscore--", arguments);
    };

    // ***** USER / ACCOUNT *****

    this.getUser = function () {
        consoleLog("--fx--PokiSDK--getUser--", arguments);
        return Promise.resolve();
    };

    this.getToken = function () {
        consoleLog("--fx--PokiSDK--getToken--", arguments);
        return Promise.resolve();
    };

    this.login = function () {
        consoleLog("--fx--PokiSDK--login--", arguments);
        return Promise.resolve();
    };

    // ***** DEVICE / URL *****

    this.shareableURL = function () {
        consoleLog("--fx--PokiSDK--shareableURL--", arguments);
        return Promise.reject();
    };

    this.getLanguage = function () {
        return (navigator.language || "en").toLowerCase().split("-")[0];
    };

    this.getDeviceInfo = function () {
        return {
            category: "desktop"
        };
    };

    // ***** SCREENSHOT *****

    this.generateScreenshot = function () {
        consoleLog("--fx--PokiSDK--generateScreenshot--", arguments);
        return Promise.resolve();
    };

    // ***** EVENTS / TRACKING *****

    this.customEvent = function () {
        consoleLog("--fx--PokiSDK--customEvent--", arguments);
    };

    this.measure = function (category, action, label, data) {
        category = String(category).trim();
        action = action === undefined ? "" : String(action).trim();
        label = label === undefined ? "" : String(label).trim();

        consoleLog(
            "--fx--PokiSDK--measure--",
            category,
            action,
            label,
            data
        );

        if (!category || !action) {
            consoleLog("PokiSDK.measure(): category and action are required.");
            return;
        }

        if ([category, action, label].some(value =>
            /[^A-Za-z0-9_: .+|-]/.test(value)
        )) {
            consoleLog("PokiSDK.measure(): invalid characters.");
            return;
        }

        window.pokiMeasureBuildin = true;

        window.parent.postMessage({
            type: "pokiMessageEvent",
            content: {
                event: "pokiTrackingMeasure",
                data: {
                    category: category,
                    action: action,
                    label: label
                }
            }
        }, "*");

        window.dispatchEvent(new CustomEvent("pokiMeasure", {
            detail: {
                category: category,
                action: action,
                label: label,
                data: data
            }
        }));
    };

    this.captureError = function () {
        consoleLog("--fx--PokiSDK--captureError--", arguments);
    };

    this.logError = function () {
        consoleLog("--fx--PokiSDK--logError--", arguments);
    };

    this.enableEventTracking = function () {
        consoleLog("--fx--PokiSDK--enableEventTracking--", arguments);
    };

    // ***** EXTERNAL LINKS *****

    this.openExternalLink = function () {
        consoleLog("--fx--PokiSDK--openExternalLink--", arguments);
    };

    this.updateGameAndReload = function () {
        consoleLog("--fx--PokiSDK--updateGameAndReload--", arguments);
    };

    // ***** PLAYER SETTINGS *****

    this.setPlayerAge = function () {
        consoleLog("--fx--PokiSDK--setPlayerAge--", arguments);
    };

    // ***** PLAYTEST *****

    this.setPlaytestCanvas = function () {
        consoleLog("--fx--PokiSDK--setPlaytestCanvas--", arguments);
    };

    this.playtestSetCanvas = function () {
        consoleLog("--fx--PokiSDK--playtestSetCanvas--", arguments);
    };

    this.playtestCaptureHtmlOnce = function () {
        consoleLog("--fx--PokiSDK--playtestCaptureHtmlOnce--", arguments);
    };

    this.playtestCaptureHtmlForce = function () {
        consoleLog("--fx--PokiSDK--playtestCaptureHtmlForce--", arguments);
    };

    this.playtestCaptureHtmlOn = function () {
        consoleLog("--fx--PokiSDK--playtestCaptureHtmlOn--", arguments);
    };

    this.playtestCaptureHtmlOff = function () {
        consoleLog("--fx--PokiSDK--playtestCaptureHtmlOff--", arguments);
    };

    this.movePill = function () {
        consoleLog("--fx--PokiSDK--movePill--", arguments);
    };
};

// ***** PROTOTYPE METHODS *****

PokiSDK.prototype.initWithVideoHB = function () {
    consoleLog("--fx--PokiSDK--initWithVideoHB--");
    return Promise.resolve("");
};

PokiSDK.prototype.customEvent = function () {
    consoleLog("--fx--PokiSDK--customEvent--", arguments);
};

// ***** ALL SDK METHODS AVAILABLE ON WINDOW *****

PokiSDK = new PokiSDK();

window.PokiSDK = PokiSDK;
