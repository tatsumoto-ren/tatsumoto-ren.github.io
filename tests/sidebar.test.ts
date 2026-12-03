// Copyright: Ajatt-Tools and contributors; https://github.com/Ajatt-Tools
// License: GNU AGPL, version 3 or later; http://www.gnu.org/licenses/agpl.html

import { JSDOM } from "jsdom";
import { expect, test } from "vitest";

import { closeDomAfterTest, evaluateBrowserScript, loadGeneratedPage, loadScript } from "./helpers.ts";

test.each([
    ["body", false],
    ["#sidebar", true],
    ["header", true],
])("handles an open sidebar click on %s", async (selector, staysOpen) => {
    const dom = closeDomAfterTest(
        new JSDOM(loadGeneratedPage("blog/search.html").serialize(), {
            runScripts: "outside-only",
            url: "http://localhost/blog/search.html",
        }),
    );
    await evaluateBrowserScript(dom.window, loadScript("blog/res/blog.js"));
    const toggle = dom.window.document.querySelector<HTMLInputElement>("#menu-btn")!;
    toggle.checked = true;
    dom.window.document.querySelector<HTMLElement>(selector as string)!.click();
    expect(toggle.checked).toBe(staysOpen);
});
