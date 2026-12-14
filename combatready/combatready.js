import { CombatReadyTimer } from "./module/timers.js";
import { CombatReadyAnimation } from "./module/animations.js";
import { initApi, updateAnimation, updateTimer } from "./module/api.js";
import { CombatReady } from "./module/combatReady.js";
import { initHooks } from "./module/hooks.js";
import { MODULE_NAME, registerSettings } from "./module/settings.js";
export let debugEnabled = 3;
// 0 = none, warnings = 1, debug = 2, all = 3
export const debug = (...args) => {
    if (debugEnabled > 1)
        console.log(`DEBUG:${MODULE_NAME} | `, ...args);
};
export const log = function (...args) {
    console.log(`${MODULE_NAME} | `, ...args);
};
export const warn = (...args) => {
    if (debugEnabled > 0)
        console.warn(`${MODULE_NAME} | `, ...args);
};
export const error = (...args) => console.error(`${MODULE_NAME} | `, ...args);
export const timelog = (...args) => warn(`${MODULE_NAME} | `, Date.now(), ...args);
const gmodule = import(`${globalThis.location.origin}${foundry.utils.getRoute('/scripts/greensock/esm/all.js')}`);
Hooks.once('socketlib.ready', () => {
    log("Register module to SocketLib");
    const socketApi = globalThis.socketlib;
    if (typeof socketApi?.registerModule !== "function") {
        warn("SocketLib is enabled but its registration API is unavailable.");
        return;
    }
    CombatReady.SOCKET = socketApi.registerModule(MODULE_NAME);
    CombatReady.SOCKET.register("timerTick", CombatReady.timerTick);
    CombatReady.SOCKET.register("timerStart", CombatReady.timerStart);
    CombatReady.SOCKET.register("timerStop", CombatReady.timerStop);
    CombatReady.SOCKET.register("timerPause", CombatReady.timerPause);
    CombatReady.SOCKET.register("timerResume", CombatReady.timerResume);
});
Hooks.once("init", () => {
});
/**
 * Ready hook
 */
Hooks.on("ready", async function () {
    log("Registering Settings");
    registerSettings();
    log("Initializing API");
    initApi();
    log("Dependencies verification");
    if (!game.modules.get("socketlib")?.active || !CombatReady.SOCKET) {
        ui?.notifications?.error("Combat Ready requires the SocketLib module to be enabled. Enable SocketLib and reload the world.");
        error("SocketLib is required but was not initialized; Combat Ready initialization stopped.");
        return;
    }
    log("Registering Main Hooks");
    initHooks();
    log("Calling Hook combatready.ready");
    Hooks.callAll("combatready.ready", CombatReadyAnimation, CombatReadyTimer);
    let masteroftime = game.settings.get(MODULE_NAME, "masteroftime");
    if (game.users?.find((user) => user.active && user.id == masteroftime) == undefined) { //Master of time not found setting first gm on list of connected players
        masteroftime = game.users?.find((user) => user.active && user.isGM)?.id ?? "";
        if (masteroftime !== "") {
            game.settings.set(MODULE_NAME, "masteroftime", masteroftime);
        }
        else {
            ui?.notifications?.notify('Please make sure there is a GM connected and reload the page.', "error");
            return;
        }
    }
    let lastTime = game.settings.get(MODULE_NAME, "lasttime") ?? 0;
    CombatReady.MASTEROFTIME = masteroftime;
    //if master of time connected do noting all is good
    updateAnimation();
    updateTimer();
    CombatReady.init();
    log("Initializing Timer");
    let timemax = (Number)(game.settings.get(MODULE_NAME, "timemax")) ?? 3;
    CombatReady.setTimeMax(timemax * 60);
    //await gsap as it could be still loading
    await gmodule;
    //check if it's our turn! since we're ready
    await CombatReady.toggleCheck();
    //@ts-ignore
    const moduleApi = game.modules.get(MODULE_NAME)?.api;
    if (moduleApi) moduleApi.isActive = true;
});
//@ts-ignore
export const gsap = (await gmodule).gsap;
