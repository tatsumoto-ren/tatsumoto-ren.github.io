// Copyright: Ajatt-Tools and contributors; https://github.com/Ajatt-Tools
// License: GNU AGPL, version 3 or later; http://www.gnu.org/licenses/agpl.html

import { describe, expect, test, vi } from "vitest";
import type { DOMWindow } from "jsdom";

import {
    bootSearch,
    makeEntry,
    resultTitles,
    typeQuery,
    typeQueryNoFlush,
    type SearchEntry,
    type SearchFixture,
} from "./helpers.ts";

type ClearingScenario = Readonly<{ hash: string; input: string; name: string; expectedHash: string }>;
type ResultStatusScenario = Readonly<{
    expectedHash: string;
    expectedStatus: string;
    expectedTitles: readonly string[];
    index: readonly SearchEntry[];
    name: string;
    query: string;
}>;

/**
 * Set a window hash and synchronously dispatch its change event.
 * When hash is omitted, the current hash is redispatched without changing it.
 * @param win - JSDOM window receiving the hash change.
 * @param hash - New hash, or the current hash when omitted.
 * @returns Nothing.
 */
function dispatchHashChange(win: DOMWindow, hash: string = win.location.hash): void {
    win.history.replaceState(null, "", hash || win.location.pathname);
    win.dispatchEvent(new win.HashChangeEvent("hashchange"));
}

/** Simulate a browser refusing a history write without changing the current URL. */
function denyHistoryWrite(win: DOMWindow, method: "pushState" | "replaceState"): void {
    vi.spyOn(win.history, method).mockImplementation(() => {
        throw new win.DOMException("History unavailable", "SecurityError");
    });
}

/** Reproduce input arriving after Back renders the previous query but before Chromium delivers hashchange. */
async function navigateBackWithInput(fixture: SearchFixture, values: readonly string[]): Promise<void> {
    const events: string[] = [];
    fixture.input?.addEventListener("input", () => events.push("input"));
    fixture.win.addEventListener("hashchange", () => events.push("hashchange"));
    fixture.win.addEventListener(
        "popstate",
        () => {
            for (const value of values) {
                typeQueryNoFlush(fixture.input as HTMLInputElement, value);
            }
        },
        { once: true },
    );
    fixture.win.history.back();
    await vi.runAllTimersAsync();
    // Typing after hashchange would pass the result assertions without exercising the race.
    expect(events).toEqual([...values.map(() => "input"), "hashchange"]);
}

/** Observe both ways a search can change the URL, including writes that leave history length unchanged. */
function observeHistoryWrites(history: History): void {
    vi.spyOn(history, "pushState");
    vi.spyOn(history, "replaceState");
}

/** Verify that the current history entry was neither replaced nor followed by a new entry. */
function assertNoHistoryWrites(history: History): void {
    expect(history.pushState).not.toHaveBeenCalled();
    expect(history.replaceState).not.toHaveBeenCalled();
}

/** Assert one query-clearing URL scenario. */
async function assertQueryClearing(scenario: ClearingScenario): Promise<void> {
    const { input, status, results, win } = await bootSearch({ hash: scenario.hash });
    const historyLength = win.history.length;
    expect(results?.children).toHaveLength(1);
    await typeQuery(input as HTMLInputElement, scenario.input);
    expect(status?.textContent).toBe("");
    expect(results?.children).toHaveLength(0);
    expect(win.location.hash).toBe(scenario.expectedHash);
    expect(win.history.length).toBe(historyLength);
}

/** Assert one rendered query status and URL scenario. */
async function assertResultStatus(scenario: ResultStatusScenario): Promise<void> {
    const { input, status, results, win } = await bootSearch({ index: scenario.index });
    await typeQuery(input as HTMLInputElement, scenario.query);
    expect(status?.textContent).toBe(scenario.expectedStatus);
    expect(resultTitles(results as HTMLElement)).toEqual(scenario.expectedTitles);
    expect(win.location.hash).toBe(scenario.expectedHash);
}

/** Verify that navigation restored the selected search without rewriting history. */
function assertRestoredSearch(fixture: SearchFixture, title: string): void {
    const query = title.toLowerCase();
    expect(fixture.input?.value).toBe(query);
    expect(fixture.win.location.hash).toBe(`#section&view=advanced&q=${query}`);
    expect(resultTitles(fixture.results as HTMLElement)).toEqual([title]);
    expect(fixture.status?.textContent).toBe("Results: 1");
    expect(fixture.win.history.length).toBe(3);
    assertNoHistoryWrites(fixture.win.history);
}

describe("query clearing", (): void => {
    test.each([
        { name: "clears an empty query and hash", hash: "#q=search", input: "   ", expectedHash: "" },
        {
            name: "removes only q from a multi-parameter hash",
            hash: "#view=advanced&q=search",
            input: "",
            expectedHash: "#view=advanced",
        },
    ] satisfies readonly ClearingScenario[])("$name", assertQueryClearing);
});

describe("plain fragment preservation", (): void => {
    test.each(["#section", "##section&view=advanced"])(
        "preserves %s while adding and clearing a query",
        async (hash): Promise<void> => {
            const fixture = await bootSearch({ hash });
            expect(fixture.win.location.hash).toBe(hash);
            expect(fixture.status?.textContent).toBe("");
            expect(fixture.results?.children).toHaveLength(0);
            await typeQuery(fixture.input as HTMLInputElement, "search");
            expect(fixture.win.location.hash).toBe(`${hash}&q=search`);
            await typeQuery(fixture.input as HTMLInputElement, "");
            expect(fixture.win.location.hash).toBe(hash);
        },
    );
});

describe("removed hash query navigation", (): void => {
    test("clears rendered results when browser navigation removes q", async (): Promise<void> => {
        const { input, results, status, win } = await bootSearch({ hash: "#q=search" });
        dispatchHashChange(win, "");
        expect(input?.value).toBe("");
        expect(status?.textContent).toBe("");
        expect(results?.children).toHaveLength(0);
    });
});

describe("query result status", (): void => {
    test.each([
        {
            name: "shows no-results status for an unmatched query",
            index: [makeEntry()],
            query: "missing",
            expectedStatus: "No results found.",
            expectedTitles: [],
            expectedHash: "#q=missing",
        },
        {
            name: "formats status for multiple matches",
            index: [makeEntry({ title: "Alpha" }), makeEntry({ title: "Beta" })],
            query: "search",
            expectedStatus: "Results: 2",
            expectedTitles: ["Alpha", "Beta"],
            expectedHash: "#q=search",
        },
        {
            name: "encodes reserved and Unicode query characters",
            index: [makeEntry({ title: "Encoded", body: "a & 日本" })],
            query: "a & 日本",
            expectedStatus: "Results: 1",
            expectedTitles: ["Encoded"],
            expectedHash: "#q=a+%26+%E6%97%A5%E6%9C%AC",
        },
    ] satisfies readonly ResultStatusScenario[])("$name", assertResultStatus);
});

describe("changed hash query navigation", (): void => {
    test.each([
        { encoded: "search%20guide", query: "search guide" },
        { encoded: "%20%20search%20guide%20", query: "search guide" },
        { encoded: "search%0Dguide", query: "search guide" },
        { encoded: "search%0Aguide", query: "search guide" },
        { encoded: "search%0D%0Aguide", query: "search guide" },
        { encoded: "%20search%0D%0A%0A%0Dguide%20", query: "search guide" },
        { encoded: "%20%0A%20", query: "" },
    ])('restoring and repeating "$encoded" preserves the history entry', async (scenario): Promise<void> => {
        const hash = `#section&view=advanced&q=${scenario.encoded}`;
        const fixture = await bootSearch({ hash });
        expect(fixture.input?.value).toBe(scenario.query);
        expect(fixture.status?.textContent).toBe(scenario.query ? "Results: 1" : "");
        observeHistoryWrites(fixture.win.history);
        await typeQuery(fixture.input as HTMLInputElement, scenario.query);
        assertNoHistoryWrites(fixture.win.history);
        expect(fixture.win.history.length).toBe(1);
        expect(fixture.win.location.hash).toBe(hash);
    });

    test("Back clears results without rewriting a punctuation-only query", async (): Promise<void> => {
        const fixture = await bootSearch();
        const history = fixture.win.history;
        // A local search would remove this query because it contains no searchable words.
        history.replaceState(null, "", "#q=!!!");
        await typeQuery(fixture.input as HTMLInputElement, "search");
        expect(fixture.results?.children).toHaveLength(1);
        observeHistoryWrites(history);
        history.back();
        await vi.runAllTimersAsync();
        expect(fixture.input?.value).toBe("!!!");
        expect(fixture.status?.textContent).toBe("");
        expect(fixture.results?.children).toHaveLength(0);
        expect(fixture.win.location.hash).toBe("#q=!!!");
        assertNoHistoryWrites(history);
    });

    test("Back cancels pending typing and Forward restores the next search", async (): Promise<void> => {
        const index = [makeEntry({ title: "Alpha" }), makeEntry({ title: "Beta" })];
        const fixture = await bootSearch({ index, hash: "#section&view=advanced" });
        const input = fixture.input as HTMLInputElement;
        const history = fixture.win.history;
        await typeQuery(input, "alpha");
        await typeQuery(input, "alpha");
        await typeQuery(input, "beta");
        await vi.runAllTimersAsync();
        expect(history.length).toBe(3);
        observeHistoryWrites(history);
        typeQueryNoFlush(input, "unfinished");
        for (const [direction, title] of [
            ["back", "Alpha"],
            ["forward", "Beta"],
        ] as const) {
            history[direction]();
            await vi.runAllTimersAsync();
            assertRestoredSearch(fixture, title);
        }
    });

    test("a stale hashchange leaves the matching navigation event pending", async (): Promise<void> => {
        const fixture = await bootSearch({ hash: "#q=first" });
        const win = fixture.win;
        const input = fixture.input as HTMLInputElement;
        win.history.replaceState(null, "", "#q=second");
        win.dispatchEvent(new win.PopStateEvent("popstate"));
        expect(input.value).toBe("second");
        typeQueryNoFlush(input, "search");
        // A delayed event from the previous URL must not consume the marker for the current one.
        const staleUrl = new URL("#q=first", win.location.href).href;
        win.dispatchEvent(new win.HashChangeEvent("hashchange", { newURL: staleUrl }));
        expect(input.value).toBe("search");
        win.dispatchEvent(new win.HashChangeEvent("hashchange", { newURL: win.location.href }));
        await vi.runAllTimersAsync();
        expect(input.value).toBe("search");
        expect(win.location.hash).toBe("#q=search");
        expect(fixture.status?.textContent).toBe("Results: 1");
    });

    test.each([
        { name: "typing", values: ["search"], denied: false, query: "search", hash: "#q=search" },
        { name: "clearing", values: [""], denied: false, query: "", hash: "" },
        { name: "clearing and retyping", values: ["", "search"], denied: false, query: "search", hash: "#q=search" },
        { name: "clearing with replacement denied", values: [""], denied: true, query: "", hash: "#q=first" },
        {
            name: "clearing and retyping with replacement denied",
            values: ["", "search"],
            denied: true,
            query: "search",
            hash: "#q=search",
        },
    ])("Back preserves $name between popstate and hashchange", async (scenario): Promise<void> => {
        const fixture = await bootSearch({ hash: "#q=first" });
        await typeQuery(fixture.input as HTMLInputElement, "second");
        const onError = vi.fn();
        fixture.win.addEventListener("error", onError);
        if (scenario.denied) {
            denyHistoryWrite(fixture.win, "replaceState");
        }
        await navigateBackWithInput(fixture, scenario.values);
        if (scenario.denied) {
            expect(fixture.win.history.replaceState).toHaveBeenCalledTimes(1);
        }
        expect(onError).not.toHaveBeenCalled();
        expect(fixture.input?.value).toBe(scenario.query);
        expect(fixture.win.location.hash).toBe(scenario.hash);
        expect(fixture.status?.textContent).toBe(scenario.query ? "Results: 1" : "");
        expect(resultTitles(fixture.results as HTMLElement)).toEqual(scenario.query ? ["Search Guide"] : []);
    });

    test("Back cancels pending typing when clearing left two identical URLs", async (): Promise<void> => {
        const fixture = await bootSearch();
        const input = fixture.input as HTMLInputElement;
        const history = fixture.win.history;
        await typeQuery(input, "search");
        await typeQuery(input, "");
        expect(history.length).toBe(2);
        // The URL alone cannot tell us whether Forward reached the cleared entry.
        const onTraversal = vi.fn();
        fixture.win.addEventListener("popstate", onTraversal);
        typeQueryNoFlush(input, "unfinished");
        history.back();
        await vi.runAllTimersAsync();
        expect(input.value).toBe("");
        expect(fixture.win.location.hash).toBe("");
        expect(fixture.status?.textContent).toBe("");
        expect(onTraversal).toHaveBeenCalledTimes(1);
        history.forward();
        await vi.runAllTimersAsync();
        expect(onTraversal).toHaveBeenCalledTimes(2);
    });

    test("a denied history write does not interrupt searching or clearing", async (): Promise<void> => {
        const fixture = await bootSearch({ hash: "#q=missing" });
        const input = fixture.input as HTMLInputElement;
        // Rendering finishes before the history write, so the results alone cannot reveal an uncaught error.
        const onError = vi.fn();
        fixture.win.addEventListener("error", onError);
        denyHistoryWrite(fixture.win, "pushState");
        denyHistoryWrite(fixture.win, "replaceState");
        await typeQuery(input, "search");
        expect(fixture.win.history.pushState).toHaveBeenCalledTimes(1);
        expect(fixture.win.history.replaceState).not.toHaveBeenCalled();
        expect(fixture.status?.textContent).toBe("Results: 1");
        expect(fixture.results?.children).toHaveLength(1);
        await typeQuery(input, "");
        expect(fixture.win.history.replaceState).toHaveBeenCalledTimes(1);
        expect(fixture.status?.textContent).toBe("");
        expect(fixture.results?.children).toHaveLength(0);
        expect(onError).not.toHaveBeenCalled();
    });

    test("responds to changed hash queries and ignores unchanged hash queries", async (): Promise<void> => {
        const { input, status, results, win } = await bootSearch({
            index: [makeEntry({ title: "Alpha", body: "alpha" }), makeEntry({ title: "Beta", body: "beta" })],
        });
        dispatchHashChange(win, "#q=%20alpha%0A%0Dalpha%20");
        expect(input?.value).toBe("alpha alpha");
        expect(status?.textContent).toBe("Results: 1");
        expect(resultTitles(results as HTMLElement)).toEqual(["Alpha"]);
        (results as HTMLElement).innerHTML = "<p>unchanged</p>";
        dispatchHashChange(win);
        expect(results?.innerHTML).toBe("<p>unchanged</p>");
    });
});
