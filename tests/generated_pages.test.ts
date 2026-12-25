// Copyright: Ajatt-Tools and contributors; https://github.com/Ajatt-Tools
// License: GNU AGPL, version 3 or later; http://www.gnu.org/licenses/agpl.html

import { describe, expect, test } from "vitest";

import { loadGeneratedPage } from "./helpers.ts";

/** Verify generated search configuration and accessibility markup. */
function assertGeneratedSearchPage(): void {
    const document = loadGeneratedPage("blog/search.html").window.document;
    const container = document.getElementById("search-container");
    const input = document.getElementById("search-input");
    const status = document.getElementById("number-results-found");

    expect(container?.dataset).toMatchObject({
        indexUrl: "search_index.json",
        loadingMessage: "Loading search index...",
        noResultsMessage: "No results found.",
        misconfiguredMessage: "Search is misconfigured.",
        failedMessage: "Failed to load search index.",
        resultsMessage: "Results: {count}",
        showingFirst: "(showing first {count})",
    });
    expect(input?.getAttribute("aria-label")).toBe("Search articles...");
    expect(status?.getAttribute("role")).toBe("status");
    expect(status?.getAttribute("aria-live")).toBe("polite");
}

/** Verify every localized search message rendered on the generated Russian page. */
function assertGeneratedRussianSearchMessages(): void {
    const document = loadGeneratedPage("ru/search.html").window.document;
    expect(document.getElementById("search-container")?.dataset).toMatchObject({
        loadingMessage: "Загрузка поискового индекса...",
        noResultsMessage: "Ничего не найдено.",
        misconfiguredMessage: "Поиск настроен неправильно.",
        failedMessage: "Не удалось загрузить поисковый индекс.",
        resultsMessage: "Результатов: {count}",
        showingFirst: "(показаны первые {count})",
    });
}

/** Verify the post-template translation key still renders its literal colon. */
function assertGeneratedTagsLabel(): void {
    const document = loadGeneratedPage("blog/faq-about.html").window.document;
    expect(document.querySelector(".blog_tags_text_before")?.textContent).toBe("Tags:");
}

/** Verify the switch is placed between Dark and Up and is wired to both translated pages. */
function assertSidebarSwitch(page: string, label: string, english: string, russian: string): void {
    const doc = loadGeneratedPage(page).window.document;
    const select = doc.querySelector<HTMLSelectElement>(".sidebar_header #dark + select.lang-switch");
    const toggle = doc.querySelector<HTMLInputElement>("input#menu-btn");
    expect(toggle?.type).toBe("checkbox");
    expect(toggle?.getAttribute("aria-controls")).toBe("sidebar");
    expect(toggle?.getAttribute("aria-label")).toBe(doc.querySelector("header label.menu-btn")?.getAttribute("title"));
    expect(select?.nextElementSibling?.id).toBe("sidebar-go-top");
    expect(select?.getAttribute("aria-label")).toBe(label);
    expect(select?.hasAttribute("data-default-language")).toBe(false);
    expect(Array.from(select!.options, option => option.value)).toEqual(["", english, russian]);
    expect(doc.querySelector('script[src="../res/lang-redirect.js"]')).not.toBeNull();
}

describe("generated pages", (): void => {
    test.each(["blog/index.html", "ru/index.html"])(
        "preserves both GitHub search parameters in the MPV scripts link on %s",
        (page): void => {
            const doc = loadGeneratedPage(page).window.document;
            const link = doc.querySelector<HTMLAnchorElement>('a[href^="https://github.com/search?"]');
            expect(link).not.toBeNull();
            // Double escaping would give GitHub a parameter named "amp;type" instead of "type".
            const query = new URL(link!.href).searchParams;
            expect(query.get("q")).toBe("topic:mpv org:Ajatt-Tools fork:true");
            expect(query.get("type")).toBe("repositories");
            expect(link?.target).toBe("_blank");
            expect(link?.rel).toBe("noopener noreferrer nofollow");
        },
    );
    test.each(["blog/setting-up-yomichan.html", "ru/setting-up-yomichan.html"])(
        "keeps add-on installers in the current tab without JavaScript on %s",
        (page): void => {
            const doc = loadGeneratedPage(page).window.document;
            // LibreWolf can block extension installation when a link opens a new tab.
            const installers = doc.querySelectorAll('a.download_button[href$=".xpi" i]');
            expect(installers.length).toBeGreaterThan(0);
            for (const installer of installers) {
                expect(installer.hasAttribute("target")).toBe(false);
                expect(installer.getAttribute("rel")).toBe("noopener noreferrer nofollow");
            }
            for (const selector of [
                'a.download_button[href^="https://chromewebstore.google.com/"]',
                'a[href="https://github.com/tatsumoto-ren/dotfiles"]',
            ]) {
                const link = doc.querySelector(selector);
                expect(link?.getAttribute("target")).toBe("_blank");
                expect(link?.getAttribute("rel")).toBe("noopener noreferrer nofollow");
            }
        },
    );
    test.each([
        ["blog/search.html", "Switch language", "search.html", "../ru/search.html"],
        ["ru/learning-kanji.html", "Сменить язык", "../blog/learning-kanji.html", "learning-kanji.html"],
    ])("connects the localized sidebar switch on %s", assertSidebarSwitch);
    test.each([
        ["blog/search.html", "../index.html", "Home", "Go home"],
        ["ru/search.html", "../ru.html", "Домой", "На главную"],
    ])("keeps the sidebar home icon localized on %s", (page, href, label, title): void => {
        const icon = loadGeneratedPage(page).window.document.querySelector(".sidebar_header .home-icon");
        const link = icon?.closest("a");
        expect(icon?.textContent).toBe(label);
        expect(link?.getAttribute("href")).toBe(href);
        expect(link?.title).toBe(title);
    });
    test("keeps search configuration and accessibility markup synchronized", assertGeneratedSearchPage);
    test("renders every localized Russian search message", assertGeneratedRussianSearchMessages);
    test("renders the translated tags label with punctuation", assertGeneratedTagsLabel);
});
