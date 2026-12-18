const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("settingsAPI", {
    getSettings: () => ipcRenderer.invoke("settings-get"),
    setSetting: (key, value) => ipcRenderer.send("settings-set", { key, value }),

    getStats: () => ipcRenderer.invoke("stats-get"),
    getHydration: () => ipcRenderer.invoke("hydration-get"),
    addWater: (amountMl) => ipcRenderer.invoke("hydration-add", amountMl),
    setHydrationGoal: (goalMl) => ipcRenderer.invoke("hydration-set-goal", goalMl),
    exportHydration: () => ipcRenderer.invoke("hydration-export"),

    pauseMovement: () => ipcRenderer.send("movement-pause"),
    resumeMovement: () => ipcRenderer.send("movement-resume"),
    stayAtPosition: () => ipcRenderer.send("movement-stay"),
    returnHome: () => ipcRenderer.send("movement-go-home")
});