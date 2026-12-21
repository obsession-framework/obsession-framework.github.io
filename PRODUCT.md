# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: Java / Spring Boot backend developers who build web UIs reluctantly or hand them to a separate JavaScript team. They want to ship a full-stack feature (page, state, server calls) in Java alone, without templates, controllers or a JS toolchain. They arrive at the docs home page to decide whether Obsession is worth a `git clone` of the starter, then return to it as the entry point to guides and reference.

## Product Purpose

Obsession is a framework for writing reactive web UIs in plain Java. A page is an ordinary class with `@State` fields and a `render()` method. At build time an annotation processor compiles the page into server-rendering Java, a small JavaScript module for the browser, and a stylesheet. The documentation site explains how to adopt and use it. Success: a Spring developer understands the model within a minute and reaches a running starter project.

## Positioning

The UI is compiled, not interpreted: the processor reads `render()` and event handlers at compile time and splits them between server and browser. A handler that touches a Spring bean runs that part on the server with no endpoint written; everything else runs in the browser. Mistakes are compile errors (`OBS-*` codes) with a message telling you what to write instead, not a blank page at runtime. Styles are typed Java calls (enums, `px(...)`), scoped per component.

## Operating Context

Readers work in IntelliJ / Gradle / Spring Boot. They will copy the Gradle snippet, clone `obsession-starter` or `obsession-todo`, and run `./gradlew bootRun`. Docs are built with Astro Starlight.

## Capabilities and Constraints

- Requires Java 21 and Spring Boot 4.2 with Spring MVC. Published via JitPack (`com.github.danyazero.obsession:obsession-spring-boot-starter`, `processor`), current release v0.3.2.
- Features: components, `@State`, `ReactiveList` with keyed `each(...)`, `where/sortedBy/reversed/empty`, `Ref<T>` row edits, typed scoped styles with `when(...)`, server rendering with hydration, `@Load` loaders taking Spring beans, server handlers with `isPending/isFailed/errorOf`, `@Head`, `@Page` routing, compile-time `OBS-*` diagnostics, Spring Boot auto-configuration.
- `render()` must stay within the subset the processor understands.
- Source: https://github.com/danyazero/obsession. Demos: obsession-starter, obsession-todo.

## Brand Commitments

- Name: Obsession. No existing logo or palette; a typographic wordmark is to be designed.
- Voice (from the README): plain, short declarative sentences, concrete, no hype. "You write no templates, no controllers and no JavaScript."
- Maturity is stated plainly: pre-1.0, API may change.
- Visual stance (revised 2026-12-20, after the user found the dark category-standard page boring and messy): a LIGHT home page. Hero and feature section follow bun.sh (heavy headline with one accent phrase; two-tone section headlines; sticky feature list beside one colour card per feature, code on a gray panel), calm and content-first like deno.com. Square corners, black 1px rules, few boxes. No live previews in the hero code window, no step/process diagrams, no diagram/line motifs, no gradients.

## Evidence on Hand

README code samples and real compiler diagnostics in `blueprint/.../diagnostics/ErrorCode.java`. No users, testimonials, benchmarks, download counts or company logos: do not fabricate any.

## Product Principles

1. Show Java, not claims: every promise on a page is backed by real code from the framework.
2. Strictness is a feature: the compiler refuses what would fail in the browser, and the docs say so.
3. Honest about maturity: pre-1.0 is stated, never hidden.
4. One language, one source: the reader should never need to think in JavaScript.

## Accessibility & Inclusion

WCAG 2.2 AA for the docs site; code samples must remain readable at high contrast and with reduced motion.
