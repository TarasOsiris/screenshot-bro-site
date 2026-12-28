# Store screenshot news watch

Weekly log of the Screenshot Bro store-screenshot news watch. Newest entry last.
Every factual claim published to the site must trace to a primary-source URL
recorded here.

## 2026-09-27

- **Scanned:** developer.apple.com/news (Jun–Sep 2026 items), the App Store
  Connect screenshot specifications reference, developer.apple.com/app-store/whats-new,
  /app-store/asset-best-practices, /app-store/product-page, the HIG
  "Designing for iPhone Duo" article (via Apple's tutorials data endpoint),
  developer.apple.com/iphone-duo, fastlane releases (RubyGems version index plus
  GitHub release notes for 2.240.0 / 2.240.1), Google Play graphic-asset
  requirements.

- **Findings:**
  - **Apple creative assets — product page headers, search results assets, the
    Asset Library and a product page preview tool.** Announced at
    <https://developer.apple.com/news/?id=kug6m2ea> (Aug 5) and pushed again in
    the iOS 27 submissions item <https://developer.apple.com/news/?id=k1mtkt1k>
    (Sep 9). Guidance and templates are live at
    <https://developer.apple.com/app-store/asset-best-practices/>; status is
    "coming this fall" per <https://developer.apple.com/app-store/whats-new/>.
    Matters because it is the first change to the product page layout that is not
    about screenshot dimensions, and because Apple states that without a search
    result asset your screenshots fill that slot (up to three, orientation
    dependent). The site had zero coverage. **Published.**
  - **Apple has not published a public pixel spec for creative assets** — only
    Figma / Photoshop / Pixelmator / Sketch templates. The dimensions circulating
    in third-party posts (3840x1646 header, 3840x2560 search, 5244x2950
    universal) are read off those templates, not from an Apple spec page.
    Deliberately not published as numbers; the article tells readers to treat the
    template as the specification.
  - **Apple Watch Ultra 4 and Series 12 are now listed** on
    <https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications>
    (Ultra 4 + Ultra 3 = 422x514; Series 12 / 11 / 10 = 416x496; SE 2 sits in the
    368x448 group). Two existing posts listed only Ultra 3 and Series 11/10. The
    pixel values were already correct — only the device lists were stale.
    **Updated.**
  - **iPhone Duo screenshot sizes** (outer 1398x2034, inner 2007x2853; App Store
    Connect uploads "available later this year"; device ships Oct 23 on iOS 27.1;
    Xcode 27.1 beta adds the simulator with the new poses). Verified on Apple's
    spec page — but `blog.app-store-screenshot-sizes` already covers all of it,
    including the upload caveat, in every locale. Not republished. Note that the
    two displays do **not** share an aspect ratio (1.455 vs 1.422), contrary to
    several secondary write-ups.
  - **fastlane 2.240.0 (Sep 14) and 2.240.1 (Sep 15).** Nothing screenshot-facing:
    the notable entries are a spaceship fix for where App Store Connect API keys
    now live, an upload_to_testflight/altool false-failure fix, and a new
    `disallow_xcodebuild_settings_lookup` option for gym/scan/snapshot. No frameit
    device frames for iPhone Duo, no iOS 27 creative-asset support. Not worth a
    post; worth watching.
  - **Google Play:** nothing material. No Play Console announcement in this window
    touching graphic assets; requirements unchanged (2–8 screenshots per form
    factor, phone required, min 320px shortest side / max 3840px longest, aspect
    no wider than 2:1, 1024x500 feature graphic).
  - **Competitors:** no launches, pricing changes or shutdowns surfaced in this
    window for the tools the site has alternative pages for.

- **Published:** `app-store-creative-assets` — "App Store Creative Assets:
  Headers and Search Results" (Guide, 2026-09-27)

- **Updated:** `app-store-screenshot-sizes`, `screenshot-sizes-app-store-google-play`
  — Apple Watch device lists corrected (added Ultra 4, Series 12, SE 2, Series 2/1);
  `dateModified` bumped to 2026-09-27 in `blog.ts` and all ten locale arrays.

- **Watching:**
  - Asset Library, product page headers and search result assets going live in
    App Store Connect ("this fall"). When they ship, the new article needs the
    real upload flow, and Apple may publish a spec table that would let us quote
    dimensions. Re-check every run.
  - iPhone Duo on Oct 23, and App Store Connect accepting Duo screenshot uploads
    "later this year" — the sizes post currently says uploads are not accepted
    yet, which becomes wrong the moment that ships.
  - fastlane: frameit iPhone Duo frames, and deliver support for the Duo display
    types or for creative assets.
  - April 2027 SDK floor (iOS 27 SDK required for uploads to App Store Connect).
    Far out, no action yet.

## 2026-09-28

Note: the previous run was 2026-09-27, so the genuinely new window here is one
day. Scanning still covered the full 7–10 day window to catch anything the last
run missed, and it caught one item (Apple's Sep 18 iPhone Duo resources).

- **Scanned:** developer.apple.com/news (all September 2026 items),
  developer.apple.com/news/releases (Xcode 27 / 27.1 beta / 27.2 beta, iOS 27.0
  and 27.2 beta 2, App Store Connect 3.3, App Store Connect API 4.5, TestFlight
  4.4.0), the App Store Connect screenshot specifications reference,
  developer.apple.com/help/app-store-connect/release-notes,
  developer.apple.com/app-store/whats-new, developer.apple.com/design/resources,
  the App Review Guidelines (section 2.3.x), the App Store Connect API 4.5 and
  4.4.1 release notes (via Apple's tutorials JSON endpoint), fastlane versions on
  RubyGems, Google Play graphic-asset requirements, plus searches on ASO
  screenshot research and competitor pricing.

- **Findings:** nothing material enough to publish.
  - **Apple shipped an official iPhone Duo product bezel** in Apple Design
    Resources — Photoshop + PNG, ~331 MB, confirmed HTTP 200 at
    <https://devimages-cdn.apple.com/design/resources/download/Bezel-iPhone-Duo.dmg>
    (linked from <https://developer.apple.com/design/resources/> under Product
    Bezels). Announced in "Build for iPhone Duo with new resources",
    <https://developer.apple.com/news/?id=nyuppv9r> (Sep 18), alongside Xcode
    27.1 beta and iOS/iPadOS 27 Figma and Sketch UI kits. The last run missed
    this item. It is real and relevant — official device art for the foldable —
    but it is one download link, not an article, and it contradicts nothing on
    the site: `blog.device-mockup-generator-app-screenshots` already lists Apple
    Design Resources as a free frame source and already covers the three Duo
    views. Not published, not edited (the post is localized inline across ten
    locales; a single optional sentence is not worth that churn). Worth folding
    into the Duo section the next time that post is edited for another reason.
  - **App Store Connect API 4.5** (Sep 22) —
    <https://developer.apple.com/documentation/appstoreconnectapi/app-store-connect-api-4-5-release-notes>.
    Nothing screenshot-facing: app performance overview data, subscription
    `marketSettings` / `multiSeatStatus`, Game Center score moderation, Korean
    age-rating overrides; deprecates the `territories` relationship on app tags.
    Notably **no Asset Library or creative-asset endpoints yet** — so the
    creative-assets feature is still not automatable.
  - **App Store Connect 3.3** (Sep 23) —
    <https://developer.apple.com/help/app-store-connect/release-notes/>. The
    iPhone/iPad app only: landscape orientation on iPhone, iPhone Mirroring
    resizing, faster internal-tester invites. Nothing about assets.
  - **Creative assets unchanged.** Product page headers, search results assets,
    the Asset Library and the product page preview are all still listed as
    "coming this fall" on <https://developer.apple.com/app-store/whats-new/>.
    No pixel spec published; the article shipped on 2026-09-27 remains accurate.
  - **Screenshot specifications unchanged** since the last run — re-verified the
    full table at
    <https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications>.
    iPhone Duo still outer 1398x2034 / inner 2007x2853 with "support for
    uploading assets available later this year". Apple Watch device lists
    (Ultra 4 / Series 12 / SE 3) match what the two size posts now say after
    last run's fix. No corrections needed.
  - **App Review Guidelines** — 2.3.3 (screenshots must show the app in use;
    text and image overlays allowed) and 2.3.7 (no prices or non-specific terms
    in screenshots and previews) are verbatim unchanged. No new screenshot or
    metadata rule.
  - **fastlane** — still 2.240.1, built 2026-09-15 (RubyGems version index). No
    release since the last run. Still no frameit Duo frames and no deliver
    support for Duo display types or creative assets.
  - **Google Play** — nothing material. No Play Console announcement in this
    window touching graphic assets; requirements unchanged.
  - **ASO research** — searches surfaced only secondary SEO blog posts recycling
    unattributed conversion percentages (20–35% lift, "first three frames carry
    70% of conversion weight", and similar). No primary study from AppTweak,
    Sensor Tower, Appfigures or Apple behind any of them. Dropped per the
    primary-source rule; nothing published.
  - **Competitors** — no launches, pricing changes or shutdowns surfaced for the
    tools the site has alternative pages for. A one-day window makes this a weak
    check; nothing to act on either way.

- **Published:** none — quiet week, correctly so. The substantive item of this
  10-day window (creative assets) was published yesterday.

- **Updated:** none. No existing post is contradicted by anything found.

- **Watching:**
  - Asset Library, product page headers, search result assets and the product
    page preview going live in App Store Connect ("this fall"). Still not in the
    API as of 4.5 — watch both the App Store Connect release notes and the next
    API release notes. When it ships, `app-store-creative-assets` needs the real
    upload flow, and Apple may finally publish quotable dimensions.
  - iPhone Duo ships Oct 23; App Store Connect accepting Duo uploads "later this
    year". `app-store-screenshot-sizes` and
    `device-mockup-generator-app-screenshots` both currently say uploads are not
    accepted yet, in all locales — both go wrong the day that ships. Highest
    priority correction on the list.
  - Apple's Duo product bezel (above) — fold into the mockup post's Duo section
    on its next edit.
  - fastlane: frameit Duo frames, deliver support for Duo display types or
    creative assets. No release since 2.240.1.
  - April 2027 SDK floor (iOS 27 SDK required for App Store Connect uploads).
    Far out, no action yet.

## 2026-10-05

- **Scanned:** developer.apple.com/news (all items through Oct 5),
  developer.apple.com/app-store/whats-new, the App Store Connect screenshot
  specifications reference, developer.apple.com/help/app-store-connect/release-notes,
  the App Store Connect API release-notes index (via Apple's tutorials JSON
  endpoint), the App Review Guidelines (full 2.3.1–2.3.12 plus a phrase search for
  "creative asset" / "product page header" / "Asset Library"), fastlane versions on
  RubyGems, Google Play's graphic asset requirements (answer/9866151, fetched raw
  and grepped rather than summarized), developer.android.com adaptive app quality
  guidelines, the Android Developers Blog (Sep–Oct 2026) and its #Googlebook hub,
  blog.google Googlebook posts, plus searches on competitor pricing and ASO
  screenshot research.

- **Findings:**
  - **Googlebook went on sale this week.** Google: "Devices arrive on shelves
    starting October 4 in the U.S., and October 5 in Canada, the U.K., Ireland,
    France, Germany, and Australia," pre-orders from Sep 21, built by Acer, ASUS,
    Dell, HP and Lenovo, from $899 —
    <https://blog.google/products-and-platforms/devices/googlebook/pre-order-googlebook/>.
    Developer framing in "Land your apps on Googlebook with adaptive development"
    (Sep 22), <https://android-developers.googleblog.com/2026/09/adaptive-development-scale-app-googlebook.html>:
    "Google Play highlights optimized titles with dedicated badging, enhanced
    search, and featured spots across curated store homepages," and optimized apps
    are "prominently highlighted for easy transfer" during phone-to-laptop setup.
    **Published.**
  - **No Googlebook screenshot slot exists, and no Play dimension changed.** Checked
    this directly rather than trusting a summary: fetched
    <https://support.google.com/googleplay/android-developer/answer/9866151> raw and
    grepped it. The single "googlebook" hit on that page is inside Google's help-widget
    JavaScript (a product-ID list), not content, and all 175 "Desktop" hits are CSS
    class names. Form factors remain phone, Large screens (Chromebook + tablets),
    Wear OS, Android TV, Automotive, Android XR. Googlebook is served by the existing
    Large screens slot. **This is the claim a careless run would have gotten wrong.**
  - **Large screens slot wording, verbatim from Google:** "For Chromebook and tablets,
    you can add a minimum of 4 screenshots to demonstrate your in-app experience.
    Upload screenshots between 1,080 and 7,680px / Use a 16:9 aspect ratio for
    landscape and a 9:16 aspect ratio for portrait / Exclude additional text that is
    not part of your core app experience, as this can get cut off on Play homepages
    on certain screen sizes." Note the page's own general requirements separately cap
    any screenshot at 3,840 px — Google carries both numbers without reconciling them.
    The article reports both and recommends 1920x1080 or 2560x1440, which satisfy
    each. Worth re-checking whether Google ever fixes this.
  - **Adaptive app quality guidelines** name the listing explicitly ("Upload
    screenshots that show off the app on tablets and foldables") and list test
    targets: Googlebook (160 ppi), Foldable (841x701 dp), 8-inch tablet (1024x640 dp),
    10.5-inch tablet (1280x800 dp), 13-inch Chromebook (1600x900 dp). Capture path is
    the "Desktop > Desktop (Preview)" emulator, which needs Android Studio Canary.
    <https://developer.android.com/docs/quality-guidelines/adaptive-app-quality>.
    Google has published no reference resolution for Googlebook beyond "160 ppi" —
    deliberately not invented one.
  - **Apple: nothing material.** No screenshot- or metadata-facing news item since
    Sep 18. The only October items are Full Disk Access changes (Oct 2,
    <https://developer.apple.com/news/?id=p6zjojqw>) and the Developer ID Sub-CA
    expiring Feb 1, 2027 (Oct 1, <https://developer.apple.com/news/?id=w4atic4c>) —
    neither touches store assets. Screenshot specifications re-verified unchanged,
    iPhone Duo still "support for uploading assets ... available later this year".
    Creative assets, Asset Library and the product page preview are all still "coming
    this fall" on /app-store/whats-new — so last run's `app-store-creative-assets`
    post remains accurate. App Review Guidelines 2.3.1–2.3.12 verbatim unchanged, and
    the phrases "creative asset", "product page header" and "Asset Library" still
    appear nowhere in them.
  - **App Store Connect API** still tops out at 4.5. No Asset Library or
    creative-asset endpoints.
  - **fastlane** — still 2.240.1, created 2026-09-15. No release since the last two
    runs. Still no frameit Duo frames, no deliver support for Duo or creative assets.
  - **Competitors** — nothing surfaced beyond secondary roundup posts recycling
    pricing. No primary vendor announcement of a launch, price change or shutdown.
  - **ASO research** — same as last run: only secondary posts citing unattributed
    conversion percentages (SplitMetrics "15–30%", and similar). No primary study.
    Dropped per the primary-source rule.

- **Published:** `googlebook-google-play-screenshots` — "Googlebook Ships: Your Play
  Large-Screen Screenshots" (Guide, 2026-10-05)

- **Updated:** none. Checked the two Play posts against the live requirements page —
  `google-play-screenshot-sizes-requirements` and
  `google-play-store-listing-graphics-checklist` already carry the large-screen rule
  (min 4, 1080–7680, 16:9/9:16), the XR rule, Wear OS, Automotive and the TV banner,
  and all of it still matches Google's page. Nothing contradicted.

- **Watching:**
  - Whether Google adds a Googlebook or desktop device type to Play Console store
    listings, or publishes a reference resolution for it. Neither exists today; if
    either lands, the new post needs the real slot and numbers.
  - The 3,840 px vs 7,680 px contradiction on Google's graphic assets page.
  - Asset Library, product page headers, search result assets and the product page
    preview going live in App Store Connect ("this fall") — still not shipped, still
    absent from the API at 4.5. When it ships, `app-store-creative-assets` needs the
    real upload flow and Apple may publish quotable dimensions.
  - iPhone Duo ships Oct 23 (18 days out); App Store Connect accepting Duo uploads
    "later this year". `app-store-screenshot-sizes` and
    `device-mockup-generator-app-screenshots` both say uploads are not accepted yet,
    in all locales — both go wrong the day that ships. Highest-priority correction.
  - Apple's Duo product bezel in Apple Design Resources — fold into the mockup post's
    Duo section on its next edit.
  - fastlane: frameit Duo frames, deliver support for Duo display types or creative
    assets. No release since 2.240.1 (three runs now).
  - April 2027 SDK floor (iOS 27 SDK required for App Store Connect uploads).

## 2026-10-12
- **Scanned:** developer.apple.com/news, App Store Connect What's New, screenshot specifications, asset best practices, creative assets specifications, manage-your-app-store-assets, App Review guideline 2.3.3 page and the guidelines page, fastlane releases. Google Play / competitors / ASO research: not re-checked this run beyond the Apple items below (no new primary-source leads).
- **Findings:**
  - **Apple published a creative assets specifications table** (header 21:9 3840x1646 / 16:9 5244x2950; search results 3:2 1920x1280–3840x2560 / 16:9 5244x2950; video 5–30 s, 30/60 fps) and upload steps for the Asset Library, with the Oct 5 announcement. Contradicted our `app-store-creative-assets` post ("no spec table", "coming this fall"). <https://developer.apple.com/help/app-store-connect/reference/app-information/creative-assets-specifications>, <https://developer.apple.com/help/app-store-connect/manage-app-information/manage-your-app-store-assets>
  - **New App Review page for guideline 2.3.3 with a majority rule**: more than half of the screenshots per device type, assessed per localization, must show the app in use (3 -> 2, 4 -> 3). <https://developer.apple.com/help/app-review/guideline-reference/2-3-3-screenshots>
  - iPhone Duo: Apple says Duo-optimized apps can be submitted now; Duo screenshots required from April 2027; spec page still lists 2007x2853 / 1398x2034. Already covered by `iphone-duo-app-store-screenshots`. <https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/>
  - fastlane 2.241.0 (Oct 10): snapshot removes unused ScreenshotRotate/ScreenshotFlatten classes, path-with-spaces fix, HTML reports open without a shell. Not material for the fastlane guides. <https://github.com/fastlane/fastlane/releases>
- **Published:** `app-store-screenshot-majority-rule`
- **Updated:** `app-store-creative-assets` (spec table, upload flow, removed "not yet available" claims; dateModified 2026-10-12 in blog.ts and all locale arrays)
- **Watching:**
  - Apple gives no rollout date for the Asset Library; the creative-assets post tells readers to confirm in their own account. App Store Connect API at 4.5 earlier: re-check for asset-library endpoints.
  - iPhone Duo ships Oct 23.
  - fastlane: frameit Duo frames, deliver Duo/creative-asset support.
  - April 2027 iOS 27 SDK floor and Duo screenshot requirement.
  - Whether the majority-rule page's "in use" threshold (no pixel measure) gets clarified.

## 2026-10-19
- **Scanned:** developer.apple.com/news, App Store Connect What's New, screenshot specifications, App Review Guidelines (2.3), fastlane releases. Google Play, competitors, ASO research: no new primary-source leads checked this run.
- **Findings:**
  - **New App Review guideline 2.3.14 (Oct 16)** on creative assets: must pertain to app content/functionality or brand, be appropriate for all audiences, and not include misleading references to other apps, unverifiable claims, or specific/discounted pricing. Also 2.5.19 split out of 2.3.1. <https://developer.apple.com/app-store/review/guidelines/>, <https://developer.apple.com/news/>
  - fastlane 2.241.1 (Oct 15): deliver adds iPhone Duo screenshot sizes (#30444); snapshot adds iPhone 18 Pro/Pro Max device names (#30443). <https://github.com/fastlane/fastlane/releases>
  - Screenshot spec page: Duo sizes unchanged (1398x2034 outer, 2007x2853 inner); required from April 2027 for apps built with iOS 27.1 SDK or later. <https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/>
- **Published:** none
- **Updated:** `app-store-creative-assets` (added 2.3.14 paragraph; dateModified 2026-10-19 in blog.ts and all 10 locales)
- **Watching:**
  - iPhone Duo ships Oct 23; App Store Connect Duo uploads — posts say not accepted yet; re-check and correct `app-store-screenshot-sizes`, `device-mockup-generator-app-screenshots`, `iphone-duo-app-store-screenshots` once live.
  - fastlane Duo support (deliver now has sizes; frameit frames still absent) — consider a mention in fastlane guides.
  - Asset Library / product page headers going live ("this fall").
  - April 2027 iOS 27 SDK floor and Duo screenshot requirement.

## 2026-10-26
- **Scanned:** developer.apple.com/news, App Store Connect release notes, screenshot specifications, fastlane releases, Google Play screenshot requirements page, web search on Duo upload status.
- **Findings:**
  - iPhone Duo reached customers Oct 23. Spec page lists Duo outer 1398x2034 / inner 2007x2853 with no "later this year" caveat; Duo screenshots required from April 2027 for apps built with iOS 27.1 SDK+. Contradicted `app-store-screenshot-sizes` and `device-mockup-generator-app-screenshots` ("uploads not accepted yet"). <https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/>, <https://developer.apple.com/help/app-store-connect/release-notes/>
  - Apple news Oct 22: multiseat subscriptions; Oct 20/22 ASC: Xcode 27.2 RC uploads, TestFlight 4.4.1 Duo support, Korea age rating change. Not screenshot-relevant.
  - fastlane: no release since 2.241.1 (Oct 15). Google Play requirements page unchanged vs. our posts (no changelog on page).
- **Published:** none
- **Updated:** `app-store-screenshot-sizes` (Duo paragraph, all 10 locales), `device-mockup-generator-app-screenshots` (Duo section, FAQ); dateModified 2026-10-26.
- **Watching:** Asset Library / product page headers going live; frameit Duo frames; April 2027 Duo screenshot requirement; whether Apple publishes Duo bezel in Design Resources; Play 3,840 vs 7,680 px inconsistency.

## 2026-11-02
- **Scanned:** developer.apple.com/news, App Store Connect release notes, screenshot specifications, fastlane releases, Google Play screenshot requirements page, web search for Play listing policy changes.
- **Findings:** nothing material this week.
  - Apple news Oct 29: Taiwan storefront commission change (not screenshot-related). ASC Oct 30: Xcode 27.2 uploads accepted. <https://developer.apple.com/news/>, <https://developer.apple.com/help/app-store-connect/release-notes/>
  - Screenshot spec page unchanged vs. our posts (Duo 1398x2034 / 2007x2853, required from April 2027 for iOS 27.1 SDK+). <https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/>
  - fastlane 2.241.2 (Oct 26): security fixes for spaceship, Fastlane.Swift, match; sigh/Windows fixes. No screenshot-tool changes, existing guides not contradicted. <https://github.com/fastlane/fastlane/releases>
  - Google Play requirements page unchanged vs. our posts; no dated Play policy change found. <https://support.google.com/googleplay/android-developer/answer/9866151>
- **Published:** none
- **Updated:** none
- **Watching:** Asset Library / product page headers going live (still no ASC release note); frameit Duo frames; April 2027 iOS 27 SDK floor and Duo screenshot requirement; Play 3,840 vs 7,680 px inconsistency; Play Android XR listing slot (8:5, 4-8 shots) — confirm our posts mention it if XR coverage is added.

## 2026-11-09
- **Scanned:** developer.apple.com/news, App Store Connect release notes, screenshot specifications, fastlane releases, Google Play screenshot requirements page.
- **Findings:** nothing material this week.
  - ASC Nov 3: iPad mini (A20 Pro) specs added; it sits in the existing 11" display class (no new required size, 13" remains the required iPad size). ASC Nov 4: App Store Connect 3.3.1 adds iPhone Duo support. Posts already say Duo uploads are accepted. <https://developer.apple.com/help/app-store-connect/release-notes/>, <https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/>
  - Apple news Nov 2: new age rating descriptors (Shared Location, Dating and Relationships) from Nov 16, all apps by Jan 12, 2027 — metadata, not screenshots. Nov 3/4: Siri AI developer preview, retention messages — not relevant. <https://developer.apple.com/news/>
  - Screenshot spec page: Duo 1398x2034 / 2007x2853, required from April 2027 for iOS 27.1 SDK+; unchanged. fastlane: no release since 2.241.2 (Oct 26). Google Play requirements page unchanged vs. our posts.
- **Published:** none
- **Updated:** none
- **Watching:** Asset Library / product page headers going live; frameit Duo frames; April 2027 Duo screenshot requirement; Play 3,840 vs 7,680 px inconsistency; Play Android XR slot (8:5, 4-8 shots); age rating descriptor deadlines (Nov 16 / Jan 12) if an age-rating post is ever added.

## 2026-11-16
- **Scanned:** developer.apple.com/news, App Store Connect release notes, screenshot specifications, fastlane releases, Google Play screenshot requirements page.
- **Findings:** nothing material this week.
  - Apple news Nov 10: Swift Student Challenge 2027 (not relevant). ASC Nov 12: On-Demand Resources uploads stop for new apps in early 2027 (not screenshot-related). Nov 3 iPad mini spec and Nov 4 ASC 3.3.1 already noted. <https://developer.apple.com/news/>, <https://developer.apple.com/help/app-store-connect/release-notes/>
  - Screenshot spec page unchanged vs. our posts (Duo 1398x2034 / 2007x2853, required from April 2027 for iOS 27.1 SDK+). <https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/>
  - fastlane: no release since 2.241.2 (Oct 26). <https://github.com/fastlane/fastlane/releases>
  - Google Play requirements page unchanged (large screens 1,080-7,680 px, 4 min; Android XR 8:5, 4-8 shots). <https://support.google.com/googleplay/android-developer/answer/9866151>
- **Published:** none
- **Updated:** none
- **Watching:** Asset Library / product page headers going live; frameit Duo frames; April 2027 Duo screenshot requirement; Play 3,840 vs 7,680 px inconsistency; age rating descriptor deadline Jan 12, 2027 (not screenshots).

## 2026-11-23
- **Scanned:** developer.apple.com/news, App Store Connect release notes, screenshot specifications, fastlane releases, Google Play screenshot requirements page.
- **Findings:** nothing material this week.
  - fastlane 2.242.0 (Nov 16): frameit adds iPhone Duo frame support (#30458); deliver stops review submission after precheck refusal; supply forced track promotion and ADC from service account impersonation. No existing post says frameit lacks Duo frames, so nothing contradicted. <https://github.com/fastlane/fastlane/releases>
  - Apple news Nov 16-18: macOS 27.3 permissions, tax/price updates, App Store Awards finalists. ASC Nov 16/19: age rating declarations (Shared Location, Dating and Relationships; all apps by Jan 12, 2027), App Compliance page, Xcode 27.3 beta 2 TestFlight uploads. None screenshot-related. <https://developer.apple.com/news/>, <https://developer.apple.com/help/app-store-connect/release-notes/>
  - Screenshot spec page unchanged vs. our posts (Duo 1398x2034 / 2007x2853; 13" iPad required; April 2027 requirement for iOS 27.1 SDK+; part of the page read via summary only). Google Play requirements page unchanged. <https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/>, <https://support.google.com/googleplay/android-developer/answer/9866151>
- **Published:** none
- **Updated:** none
- **Watching:** Asset Library / product page headers going live; April 2027 Duo screenshot requirement; Play 3,840 vs 7,680 px inconsistency; age rating deadline Jan 12, 2027 (not screenshots); consider a frameit Duo mention in fastlane guide if a further fastlane release adds screenshot features.

## 2026-11-30
- **Scanned:** developer.apple.com/news, App Store Connect release notes, screenshot specifications, fastlane releases, Google Play screenshot requirements page.
- **Findings:** nothing material this week.
  - Apple news: newest item still Nov 18 (App Store Award finalists); nothing new since last run. <https://developer.apple.com/news/>
  - ASC release notes: newest entry Nov 19 (age ratings); nothing new. <https://developer.apple.com/help/app-store-connect/release-notes/>
  - Screenshot spec page unchanged (Duo 1398x2034 / 2007x2853; 13" iPad required; April 2027 Duo requirement for iOS 27.1 SDK+). <https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/>
  - fastlane: still 2.242.0 (Nov 16). <https://github.com/fastlane/fastlane/releases>
  - Google Play requirements page unchanged. <https://support.google.com/googleplay/android-developer/answer/9866151>
- **Published:** none
- **Updated:** none
- **Watching:** Asset Library / product page headers going live; April 2027 Duo screenshot requirement; Play 3,840 vs 7,680 px inconsistency; age rating deadline Jan 12, 2027 (not screenshots).

## 2026-12-07
- **Scanned:** developer.apple.com/news, App Store Connect release notes, screenshot specifications, fastlane releases, Google Play screenshot requirements page.
- **Findings:** nothing material this week.
  - Apple news: only new item is Dec 3 App Store Award winners (not relevant). <https://developer.apple.com/news/>
  - ASC release notes: newest entry still Nov 19 (age ratings); nothing new. <https://developer.apple.com/help/app-store-connect/release-notes/>
  - Screenshot spec page unchanged (Duo 1398x2034 / 2007x2853; 13" iPad required; April 2027 requirement for iOS 27.1 SDK+). <https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/>
  - fastlane: still 2.242.0 (Nov 16). <https://github.com/fastlane/fastlane/releases>
  - Google Play requirements page unchanged (phones 2-8, XR 8:5 4-8). <https://support.google.com/googleplay/android-developer/answer/9866151>
- **Published:** none
- **Updated:** none
- **Watching:** Asset Library / product page headers going live; April 2027 Duo screenshot requirement; Play 3,840 vs 7,680 px inconsistency; age rating deadline Jan 12, 2027 (not screenshots).

## 2026-12-14
- **Scanned:** developer.apple.com/news, App Store Connect release notes, screenshot specifications, fastlane releases (2.243.0 tag page), Google Play screenshot requirements page.
- **Findings:**
  - fastlane 2.243.0 (Dec 11; follows 2.242.0 Nov 16): deliver per-set sync_screenshots that deletes extra copies, custom product page uploads, App Store header/search images; supply clear_missing_screenshot_types and framed-copy-only upload; snapshot retry-failed-devices, report_only, macOS capture; frameit iPad Pro 13" (M5), concurrent_workers. Substantive, so published a post. <https://github.com/fastlane/fastlane/releases/tag/2.243.0>
  - Apple news: nothing new since Dec 3 (App Store Awards). ASC release notes Dec 7 (Xcode 27.3 RC uploads), Dec 9 (App Review Help link), Dec 10 (geographic coverage files deprecated): none screenshot-related. <https://developer.apple.com/news/>, <https://developer.apple.com/help/app-store-connect/release-notes/>
  - Screenshot spec page unchanged (Duo 1398x2034 / 2007x2853; 13" iPad required; April 2027 Duo requirement for iOS 27.1 SDK+). Google Play requirements page unchanged. <https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/>, <https://support.google.com/googleplay/android-developer/answer/9866151>
- **Published:** fastlane-2-243-screenshot-changes (only the plain route added to routes.ts: locale URLs redirect via blog.locale-redirect, so no :locale route; cover comes from COVER_TEMPLATES in blog-images.ts, no Unsplash thumb or BLOG_THUMB_ALT exists any more; OG image not generated, needs `npm run og` with Chrome)
- **Updated:** none. The existing fastlane guide does not mention sync_screenshots/supply options; consider a short note on a later run.
- **Watching:** the fastlane post describes behavior from release-note titles only (option names for custom product page upload not confirmed); Asset Library / header images; April 2027 Duo requirement; Play 3,840 vs 7,680 px inconsistency; age rating deadline Jan 12, 2027 (not screenshots).

## 2026-12-21
- **Scanned:** developer.apple.com/news, screenshot specifications, fastlane releases, Google Play screenshot requirements page. App Store Connect release notes fetch aborted (not re-checked this run).
- **Findings:** nothing material this week.
  - Apple news Dec 14-15: Group Purchases, App Replacement, beta 27.4 release (titles only; none screenshot-related). <https://developer.apple.com/news/>
  - Screenshot spec page unchanged (Duo 1398x2034 / 2007x2853; 13" iPad required; April 2027 requirement for iOS 27.1 SDK+). <https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/>
  - fastlane: still 2.243.0 (Dec 11). <https://github.com/fastlane/fastlane/releases>
  - Google Play requirements page: phones 2-8, large screens 4 min, XR 8:5 4-8; foldables 3-8 (1:1 inner required, 960-3,840 px) — not compared against our posts this run. <https://support.google.com/googleplay/android-developer/answer/9866151>
- **Published:** none
- **Updated:** none
- **Watching:** ASC release notes (re-check, fetch failed); beta 27.4 for simulator/spec changes; Asset Library / header images; April 2027 Duo requirement; Play 3,840 vs 7,680 px inconsistency; verify foldable requirements against our Play posts; age rating deadline Jan 12, 2027.

## 2026-12-28
- **Scanned:** developer.apple.com/news, App Store Connect release notes (first 100k chars; newest entries), screenshot specifications, fastlane releases, Google Play screenshot requirements page.
- **Findings:** nothing material this week.
  - Apple news: Dec 23 "Age assurance frameworks and updates" and Dec 15 beta releases (titles only; not screenshot-related). <https://developer.apple.com/news/>
  - ASC release notes: newest Dec 14 (Xcode 27.3 / SDK 27.3 uploads), Dec 10 (geographic coverage files deprecated). Not screenshot-related. <https://developer.apple.com/help/app-store-connect/release-notes/>
  - Screenshot spec page unchanged (Duo 1398x2034 / 2007x2853; 13" iPad required; April 2027 requirement for iOS 27.1 SDK+). <https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications/>
  - fastlane: still 2.243.0 (Dec 11). <https://github.com/fastlane/fastlane/releases>
  - Google Play page unchanged: phones 2-8 (320-3,840 px), large screens 4 min (1,080-7,680 px), foldables 3-8 (960-3,840 px; 1:1 inner, 4:3 inner, 10:16 outer for apps), XR 8:5 4-8. <https://support.google.com/googleplay/android-developer/answer/9866151>
- **Published:** none
- **Updated:** none
- **Watching:** Dec 23 age-assurance news (check for listing/metadata impact); beta 27.4; Asset Library / header images; April 2027 Duo requirement; Play 3,840 vs 7,680 px inconsistency; foldable requirements still not compared against our Play posts; age rating deadline Jan 12, 2027.
