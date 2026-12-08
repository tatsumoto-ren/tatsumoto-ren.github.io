// Copyright: Ajatt-Tools and contributors; https://github.com/Ajatt-Tools
// License: GNU AGPL, version 3 or later; http://www.gnu.org/licenses/agpl.html

import { JSDOM, type DOMWindow } from "jsdom";
import { expect, test, vi } from "vitest";

import { closeDomAfterTest, deferred, evaluateBrowserScript, loadScript } from "./helpers.ts";

type CodeBlocks = Readonly<{ win: DOMWindow; firstButton: HTMLButtonElement; button: HTMLButtonElement }>;

/** Model the rendered text of a preformatted block since JSDOM does not lay out line breaks. */
function getCopyButton(pre: HTMLPreElement): HTMLButtonElement {
    Object.defineProperty(pre, "innerText", {
        get: () => {
            const copy = pre.cloneNode(true) as HTMLPreElement;
            copy.querySelectorAll("br").forEach(br => br.replaceWith("\n"));
            return copy.textContent;
        },
    });
    return pre.querySelector<HTMLButtonElement>("button.code_select_button")!;
}

/** Initialize two wrapped code blocks with a clipboard getter scoped to the test window. */
async function loadCodeBlocks(
    getClipboard: () => Pick<Clipboard, "writeText"> | undefined = () => ({
        writeText: vi.fn().mockResolvedValue(undefined),
    }),
): Promise<CodeBlocks> {
    const dom = closeDomAfterTest(
        new JSDOM(
            '<input name="blog-theme" id="light"><input id="menu-btn" type="checkbox">' +
                '<main><div class="pre-wrap"><pre><code>first<br>block\n</code></pre></div>' +
                '<div class="pre-wrap"><pre><code>one\n  two\n</code></pre></div></main>',
            { runScripts: "outside-only", url: "https://example.org/blog/post.html" },
        ),
    );
    await evaluateBrowserScript(dom.window, loadScript("blog/res/blog.js"));
    Object.defineProperty(dom.window.navigator, "clipboard", { get: getClipboard });
    const blocks = dom.window.document.querySelectorAll<HTMLPreElement>("main .pre-wrap > pre");
    return { win: dom.window, firstButton: getCopyButton(blocks[0]!), button: getCopyButton(blocks[1]!) };
}

test.each([
    ["firstButton", "first\nblock\n"],
    ["button", "one\n  two\n"],
] as const)("copies the rendered text for %s and clears its copied status", async (key, expected): Promise<void> => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    const fixture = await loadCodeBlocks(() => ({ writeText }));
    const button = fixture[key];
    button.click();
    expect(writeText).toHaveBeenCalledExactlyOnceWith(expected);
    await vi.advanceTimersByTimeAsync(0);
    expect(button.getAttribute("status")).toBe("copied");
    expect(fixture.win.getSelection()?.rangeCount).toBe(0);
    await vi.advanceTimersByTimeAsync(800);
    expect(button.hasAttribute("status")).toBe(false);
});

test.each(["unavailable", "denied"])("selects the clicked block when clipboard access is %s", async reason => {
    const clipboard = reason === "denied" ? { writeText: vi.fn().mockRejectedValue(new Error("denied")) } : undefined;
    const { win, button } = await loadCodeBlocks(() => clipboard);
    button.click();
    await vi.advanceTimersByTimeAsync(0);
    expect(button.getAttribute("status")).toBe("selected");
    expect(win.getSelection()?.toString()).toBe("one\n  two\n");
    await vi.advanceTimersByTimeAsync(800);
    expect(button.hasAttribute("status")).toBe(false);
});

test.each(["clipboard getter", "writeText"])("selects the clicked block when %s throws synchronously", async source => {
    const denyAccess = (): never => {
        throw new DOMException("Clipboard access denied", "SecurityError");
    };
    const { win, button } = await loadCodeBlocks(
        source === "clipboard getter" ? denyAccess : () => ({ writeText: denyAccess }),
    );
    button.click();
    await vi.advanceTimersByTimeAsync(0);
    expect(button.getAttribute("status")).toBe("selected");
    expect(win.getSelection()?.toString()).toBe("one\n  two\n");
});

test("keeps feedback for a full interval after the second copy", async () => {
    const { button } = await loadCodeBlocks();
    button.click();
    await vi.advanceTimersByTimeAsync(400);
    expect(button.getAttribute("status")).toBe("copied");
    button.click();
    // The first click's timeout would expire here.
    await vi.advanceTimersByTimeAsync(400);
    expect(button.getAttribute("status")).toBe("copied");
    await vi.advanceTimersByTimeAsync(399);
    expect(button.getAttribute("status")).toBe("copied");
    await vi.advanceTimersByTimeAsync(1);
    expect(button.hasAttribute("status")).toBe(false);
});

test("ignores an older clipboard denial after a newer copy succeeds", async () => {
    const first = deferred<void>();
    const writeText = vi.fn().mockReturnValueOnce(first.promise).mockResolvedValueOnce(undefined);
    const { win, button } = await loadCodeBlocks(() => ({ writeText }));
    button.click();
    button.click();
    await vi.advanceTimersByTimeAsync(400);
    expect(button.getAttribute("status")).toBe("copied");
    first.reject(new Error("denied"));
    await vi.advanceTimersByTimeAsync(0);
    expect(button.getAttribute("status")).toBe("copied");
    expect(win.getSelection()?.rangeCount).toBe(0);
    await vi.advanceTimersByTimeAsync(400);
    expect(button.hasAttribute("status")).toBe(false);
});

test.each(["copied", "selected"] as const)(
    "a late denial on another block preserves the latest %s result",
    async status => {
        const first = deferred<void>();
        const writeText = vi.fn().mockReturnValueOnce(first.promise);
        if (status === "copied") writeText.mockResolvedValueOnce(undefined);
        else writeText.mockRejectedValueOnce(new Error("denied"));
        const { win, button, firstButton } = await loadCodeBlocks(() => ({ writeText }));
        firstButton.click();
        button.click();
        await vi.advanceTimersByTimeAsync(0);
        first.reject(new Error("late denial"));
        await vi.advanceTimersByTimeAsync(0);
        expect(firstButton.hasAttribute("status")).toBe(false);
        expect(button.getAttribute("status")).toBe(status);
        expect(win.getSelection()?.toString()).toBe(status === "selected" ? "one\n  two\n" : "");
    },
);
