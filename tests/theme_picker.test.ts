// Copyright: Ajatt-Tools and contributors; https://github.com/Ajatt-Tools
// License: GNU AGPL, version 3 or later; http://www.gnu.org/licenses/agpl.html

import { expect, test, vi } from "vitest";

import { evaluateBrowserScript, loadGeneratedPage, loadScript } from "./helpers.ts";

test.each(["unknown-theme", "[", "menu-btn"])("falls back to light for an unsupported saved theme %j", async saved => {
    const { window } = loadGeneratedPage("blog/search.html", {
        runScripts: "outside-only",
        url: "http://localhost/blog/search.html",
    });
    window.localStorage.setItem("blog-theme", saved);
    const doc = window.document;
    const pre = doc.createElement("pre");
    doc.querySelector("main")!.append(pre);
    await evaluateBrowserScript(window, loadScript("blog/res/blog.js"));
    expect(doc.documentElement.className).toBe("light");
    expect(doc.querySelector<HTMLInputElement>('input[name="blog-theme"]:checked')?.id).toBe("light");
    expect(pre.querySelector("button.code_select_button")).not.toBeNull();
});

/** Seed a saved preference before applying the browser's storage restrictions. */
function configureStorage(window: import("jsdom").DOMWindow, access: string): Storage {
    const storage = window.localStorage;
    storage.setItem("blog-theme", "pink");
    const denyAccess = (): never => {
        throw new window.DOMException("Storage access denied", "SecurityError");
    };
    if (access === "blocked storage") Object.defineProperty(window, "localStorage", { get: denyAccess });
    if (access === "blocked read") vi.spyOn(window.Storage.prototype, "getItem").mockImplementation(denyAccess);
    if (access === "blocked write") vi.spyOn(window.Storage.prototype, "setItem").mockImplementation(denyAccess);
    return storage;
}

test.each(["available", "blocked read", "blocked write", "blocked storage"])(
    "initializes the page and applies theme changes with %s",
    async access => {
        const { window } = loadGeneratedPage("blog/search.html", {
            runScripts: "outside-only",
            url: "http://localhost/blog/search.html",
        });
        const storage = configureStorage(window, access);
        const doc = window.document;
        const pre = doc.createElement("pre");
        doc.querySelector("main")!.append(pre);
        await evaluateBrowserScript(window, loadScript("blog/res/blog.js"));
        const initial = access === "blocked read" || access === "blocked storage" ? "light" : "pink";
        expect(doc.documentElement.className).toBe(initial);
        expect(doc.querySelector<HTMLInputElement>("#" + initial)?.checked).toBe(true);
        expect(pre.querySelector("button.code_select_button")).not.toBeNull();
        doc.querySelector<HTMLInputElement>("#dark")!.click();
        expect(doc.documentElement.className).toBe("dark");
        expect(storage["blog-theme"]).toBe(
            access === "blocked write" || access === "blocked storage" ? "pink" : "dark",
        );
    },
);
