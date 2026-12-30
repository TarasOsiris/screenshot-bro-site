import { ToolCallout } from "~/components/tools/ToolCallout";
import type { Route } from "./+types/blog.app-store-screenshot-examples";
import { BlogArticleShell } from "~/components/BlogArticleShell";
import { buildBlogPostLinks, buildBlogPostMeta } from "~/config/blog-seo";
import { type LocaleCode } from "~/config/localization";
import { Link, useLoaderData } from "react-router";
import { AppleImage } from "~/components/tools/AppleImage";
import { appleImage, galleryPath, listingUrl, longDate, median } from "~/lib/store-gallery";
import { loadCategory, loadSummaries } from "~/lib/store-gallery.server";

const SLUG = "app-store-screenshot-examples";

// What each set shows was read from the pictures in app/data/store-screenshots.
const APP_EXAMPLES = [
  {
    id: "389801252",
    category: "photo-video",
    name: "Instagram",
    pattern: "One idea in each picture",
    shows: "Black background, a caption of two lines and one phone. A hand-drawn circle or arrow points at the word or button that matters: Reels, creators, the send button.",
    takeaway:
      "Point at one thing. A circle costs nothing and tells the eye where to look at thumbnail size.",
  },
  {
    id: "297606951",
    category: "shopping",
    name: "Amazon Shopping",
    pattern: "Five screenshots, one color",
    shows: "Solid orange in every picture. The set goes from the slogan to deals, product details, the camera search and customer reviews.",
    takeaway:
      "A small set can be enough. Each picture answers one shopping question, in the order a buyer asks it.",
  },
  {
    id: "368677368",
    category: "travel",
    name: "Uber",
    pattern: "A picture that continues, then a timeline",
    shows: "The first two screenshots share a tilted phone and one car. From the third, a line connects the steps: destination, ride, price, pickup spot.",
    takeaway:
      "If you connect screenshots, connect them for a reason. Here the line is the booking flow.",
  },
  {
    id: "570060128",
    category: "education",
    name: "Duolingo",
    pattern: "The caption is a button at the bottom",
    shows: "White background, almost no device frame, and a large colored label at the bottom of each picture. The label looks like a button in the app.",
    takeaway:
      "Use the shapes of your own interface for the captions. The set then looks like the product.",
  },
  {
    id: "571800810",
    category: "health-fitness",
    name: "Calm",
    pattern: "Proof before product",
    shows: "The first two screenshots are only awards, press names and a review count on a blue sky. The app appears in the third picture.",
    takeaway:
      "The order is bold, but only a known brand can wait until picture three to show the app. Do not copy the Apple awards: see the note below the list.",
  },
  {
    id: "426826309",
    category: "health-fitness",
    name: "Strava",
    pattern: "Community before statistics",
    shows: "An award and an Apple Watch first, then comments from friends, and only then the workout map. Orange light comes from the bottom of each picture.",
    takeaway:
      "Lead with the reason people stay. For Strava that is other people, not charts.",
  },
  {
    id: "387771637",
    category: "health-fitness",
    name: "Nike Run Club",
    pattern: "A poster, then the app",
    shows: "Picture one is a photo with a huge slogan and no interface. The next pictures show progress, audio coaching and training plans, each with a short caption in capitals.",
    takeaway:
      "A poster can open the set when the next picture shows the app at once.",
  },
  {
    id: "324684580",
    category: "music",
    name: "Spotify",
    pattern: "The highlighted word changes",
    shows: "The first picture says music, podcasts and audiobooks. The next ones take one of these at a time, with the key word in green and a photo of a listener.",
    takeaway:
      "Say the full promise first. Then give each part its own picture.",
  },
  {
    id: "544007664",
    category: "photo-video",
    name: "YouTube",
    pattern: "One verb for each picture",
    shows: "Create, Discover Shorts, Watch, Stream Music, Discover. White background, one large word, one small line.",
    takeaway:
      "Try to write each caption as one verb. If you cannot, the picture has more than one job.",
  },
  {
    id: "429047995",
    category: "lifestyle",
    name: "Pinterest",
    pattern: "A set for the season",
    shows: "On the date of our data the set was green, with a holiday slogan. The photos and the interface use the same color.",
    takeaway:
      "A seasonal set shows that the app is alive. Plan the date when you change it back.",
  },
  {
    id: "618783545",
    category: "business",
    name: "Slack",
    pattern: "Text first, in brand purple",
    shows: "The first picture has no interface, only two sentences and an arrow to the next picture. Yellow marks the key words in each caption.",
    takeaway:
      "A text picture works if it tells people what the product is in five seconds.",
  },
  {
    id: "327630330",
    category: "productivity",
    name: "Dropbox",
    pattern: "A customer quote in the middle",
    shows: "Files, uploads and the document scanner come first. The fourth picture is a five-star quote with a name and a job title.",
    takeaway:
      "Put social proof after the first proof of function, when the reader starts to doubt.",
  },
  {
    id: "535886823",
    category: "utilities",
    name: "Google Chrome",
    pattern: "Feature names as chips",
    shows: "The key word of each caption is a blue chip with the icon of the feature: Browse, Gemini, Lens, Translate, Autofill.",
    takeaway:
      "People can later find the feature by its icon. Use the same icon as the app.",
  },
  {
    id: "1500855883",
    category: "photo-video",
    name: "CapCut",
    pattern: "The result fills the picture",
    shows: "A caption of two or three words, and below it the editor with a strong image. The before and after are in one frame.",
    takeaway:
      "For creative tools, show the result and the control that makes it in the same picture.",
  },
  {
    id: "835599320",
    category: "entertainment",
    name: "TikTok",
    pattern: "Logo picture, then the feed",
    shows: "The brand picture is black, red and blue. The other pictures show the same feed with different topics: science, recipes, sport.",
    takeaway:
      "If the interface never changes, change the content. Each picture then speaks to a different person.",
  },
  {
    id: "938003185",
    category: "finance",
    name: "Robinhood",
    pattern: "Numbers as the headline",
    shows: "Black background, thin type and one neon color. Two pictures replace the interface with one large number.",
    takeaway:
      "One number is stronger than a full screen. Check the rules for prices and offers first: see the note below the list.",
  },
  {
    id: "886427730",
    category: "finance",
    name: "Coinbase",
    pattern: "Trust words are marked",
    shows: "SECURELY, MOST TRUSTED, 1:1 and PROTECTIONS have a solid block behind them. The backgrounds change between blue, black and gray.",
    takeaway:
      "Find the fear of your category. Mark the words that answer it.",
  },
  {
    id: "1511601750",
    category: "productivity",
    name: "1Password",
    pattern: "A joke that explains the product",
    shows: "“Go ahead. Forget your passwords.” is the first caption. Small labels stick out of the phone to name the details.",
    takeaway:
      "A caption can have a voice. It must still say what the app does.",
  },
  {
    id: "469863705",
    category: "education",
    name: "Khan Academy",
    pattern: "One background color for each topic",
    shows: "The first two pictures share a tilted device with the list of subjects. After that each picture has its own color, with the same texture.",
    takeaway:
      "Different colors can still look like one set if the texture and the type stay the same.",
  },
  {
    id: "284910350",
    category: "food-drink",
    name: "Yelp",
    pattern: "Not only restaurants",
    shows: "Delivery, quotes for a plumber, a hair salon, reservations. Each caption has a small red icon.",
    takeaway:
      "If people know you for one thing, use the set to show the others.",
  },
  {
    id: "422689480",
    category: "productivity",
    name: "Gmail",
    pattern: "The important part leaves the phone",
    shows: "The tabs, the smart replies and the search field are larger than the phone and cover its edges.",
    takeaway:
      "Enlarge the one control the caption speaks about. The rest of the screen is only context.",
  },
  {
    id: "1113153706",
    category: "business",
    name: "Microsoft Teams",
    pattern: "The plain set",
    shows: "Small captions on light purple, and a complete phone in each picture. Chat, video, channels, accounts, calendar.",
    takeaway:
      "It is clear, but the captions are small in search results. Compare it with Gmail at the same size.",
  },
  {
    id: "367003839",
    category: "travel",
    name: "Booking.com",
    pattern: "Cards on top of the phone",
    shows: "Large black captions at the left. The search box, the price and the filter are cards that come out of the phone.",
    takeaway:
      "Cards make the text of the interface readable. Do not copy the price: see the note below the list.",
  },
  {
    id: "401626263",
    category: "travel",
    name: "Airbnb",
    pattern: "The same phone position every time",
    shows: "Sand background, a caption of two short lines and the same phone frame. Only the screen changes.",
    takeaway:
      "A strict layout is easy to update and to translate. Airbnb has 54 app languages in our data.",
  },
  {
    id: "1064216828",
    category: "news",
    name: "Reddit",
    pattern: "A new color for each picture",
    shows: "Orange, pink, yellow, green and turquoise. Captions sit in speech bubbles, and the mascot is in the first and the last pictures.",
    takeaway:
      "Loud colors need one constant element. Here it is the speech bubble.",
  },
] as const;

// Posts are written in English only. /{locale}/blog/<slug> 301s to this URL
// (routes/blog.locale-redirect.tsx), so the page always renders as "en".
export async function loader() {
  const { date, all } = await loadSummaries();
  const examples = [];
  for (const example of APP_EXAMPLES) {
    const category = await loadCategory(example.category);
    // A later collection can miss an app: the text then stays without pictures.
    const app = category?.apps.find((item) => item.id === example.id);
    examples.push({
      ...example,
      categoryName: category?.name ?? "",
      app: app && { rank: app.k, url: listingUrl(app), pictures: app.p.slice(0, 3), count: app.p.length, width: app.w, height: app.h },
    });
  }
  return { locale: "en" as LocaleCode, date, total: all.apps, median: all.median, dark: all.dark, connected: all.connected, examples };
}

export const meta: Route.MetaFunction = ({ matches }) =>
  buildBlogPostMeta(SLUG, matches);

export const links: Route.LinksFunction = () => buildBlogPostLinks(SLUG);

export default function BlogPost() {
  const { locale, date, total, median: medianCount, dark, connected, examples } = useLoaderData<typeof loader>();
  const counts = examples.flatMap(({ app }) => (app ? [app.count] : []));

  return (
    <BlogArticleShell
      slug={SLUG}
      locale={locale}
      tldr={`These are the first three App Store screenshots of 25 well-known iPhone apps, from the US top free charts of ${longDate(date)}. The pattern is almost always the same: one idea in each picture, a short caption next to one phone, and one background system for the full set. These 25 apps show ${Math.min(...counts)} to ${Math.max(...counts)} screenshots, with a median of ${median(counts)}. The sets differ in the first picture: a slogan, a feature or an award.`}
      ctaMessage="Build a reusable screenshot system once, then update every device size and localization without recreating the set by hand."
      seoLinks={[
        {
          href: "/blog/app-store-screenshot-order",
          label: "App Store screenshot order",
          description: "turn example patterns into a first-three-screenshot sequence.",
        },
        {
          href: "/blog/app-store-screenshot-copywriting-examples",
          label: "App Store screenshot caption examples",
          description: "write clearer ASO copy for the screenshots you design.",
        },
        {
          href: "/blog/app-store-screenshot-mistakes",
          label: "App Store screenshot mistakes",
          description: "avoid common conversion and review problems before upload.",
        },
      ]}
      faqs={[
        {
          question: "Do App Store screenshots affect ASO?",
          answer:
            "Screenshots mainly affect conversion after users reach your listing. Apple says App Store searchability comes from app name, subtitle, keywords, and company name, so screenshots should support the promise those fields create.",
        },
        {
          question: "How many App Store screenshot examples should I study?",
          answer:
            "Look at the top 10 apps of your own category first, and then at three apps you like from other categories. Write down the order of the ideas, not the colors.",
        },
        {
          question: "What makes a strong App Store screenshot example?",
          answer:
            "A strong example shows the app in use, explains one clear benefit, and puts the most important user outcome near the beginning of the screenshot sequence.",
        },
      ]}
    >
      <p>
        This page shows the pictures, not only a description of them. We looked at
        each set and wrote down what the app shows first, what comes next, and what
        you can use for your own app. The pictures load from Apple&apos;s image
        server. If an app changes its listing, a picture can disappear.
      </p>

      <ToolCallout tool="app-store-screenshot-gallery">
        See the full sets of {total.toLocaleString("en-US")} top free apps in 24 categories. Filter them by color and by number of screenshots.
      </ToolCallout>

      <h2>25 App Store Screenshot Examples</h2>
      {examples.map(({ id, name, category, categoryName, pattern, shows, takeaway, app }) => (
        <section key={id}>
          <h3>
            {name}: {pattern}
          </h3>
          {app ? (
            <>
              <div className={`my-4 grid gap-2 sm:gap-3 ${app.width > app.height ? "grid-cols-1" : "grid-cols-3"}`}>
                {app.pictures.map((path, index) => (
                  <AppleImage
                    key={path}
                    src={appleImage(path, 480, 1040)}
                    width={app.width}
                    height={app.height}
                    alt={`${name} App Store screenshot ${index + 1}`}
                    className="m-0 h-auto w-full rounded-xl border border-black/10"
                  />
                ))}
              </div>
              <p className="text-sm">
                No. {app.rank} in <Link to={galleryPath(category)}>{categoryName}</Link> · {app.count} screenshots ·{" "}
                <a href={app.url} target="_blank" rel="noopener noreferrer">
                  App Store listing
                </a>
              </p>
            </>
          ) : null}
          <p>{shows}</p>
          <p>
            <strong>Use it:</strong> {takeaway}
          </p>
        </section>
      ))}

      <h2>What You Should Not Copy</h2>
      <p>
        Some of these sets show things that Apple&apos;s current{" "}
        <a href="https://developer.apple.com/app-store/asset-best-practices/">
          asset best practices
        </a>{" "}
        tell developers to leave out. Calm and Strava show Apple awards. Booking.com
        shows a discounted price, and Robinhood shows the price of a plan. A large
        brand can have such a picture live for a long time. That is not a promise
        that App Review accepts it from you. Our guide to{" "}
        <a href="/blog/app-store-screenshots-rejected-fix">
          rejected screenshots
        </a>{" "}
        lists the rules that cause the most problems.
      </p>

      <h2>What These Examples Have in Common</h2>
      <h3>1. One idea in each picture</h3>
      <p>
        Read only the captions of one set from left to right. In Uber, YouTube and
        Gmail they make a list of actions. Each caption has one action. If your
        caption needs the word &ldquo;and&rdquo; two times, make two pictures.
      </p>
      <h3>2. The first picture has a different job</h3>
      <p>
        Nike Run Club, Slack, TikTok, Reddit and Calm open with a brand picture. Instagram,
        CapCut, Chrome and Airbnb open with the app itself. The brand picture is a
        safe choice only when people already know the name. For a new app, show the
        main task first: up to three screenshots can appear in search results.
      </p>
      <h3>3. The background is a system</h3>
      <p>
        Amazon uses one color. Reddit uses a new color for each picture. Both work,
        because one element never changes. In all {total.toLocaleString("en-US")} apps of our data,{" "}
        {Math.round(dark)}% start with a dark picture, and at least {Math.round(connected)}% connect
        two screenshots. The{" "}
        <Link to="/app-store-screenshot-statistics">screenshot statistics</Link>{" "}
        page has the numbers for each category.
      </p>
      <h3>4. The number of screenshots is not the point</h3>
      <p>
        Amazon, YouTube and 1Password show five. Strava, Chrome and Gmail use all
        ten. The median app in the top free charts has {medianCount}. Stop when the next
        picture does not answer a new question.
      </p>

      <h2>A Simple Screenshot Sequence to Steal</h2>
      <ol>
        <li>
          <strong>Screenshot 1:</strong> the main outcome or most valuable user
          task.
        </li>
        <li>
          <strong>Screenshot 2:</strong> the workflow that proves the promise.
        </li>
        <li>
          <strong>Screenshot 3:</strong> the differentiator: speed, automation,
          content depth, privacy, collaboration, or personalization.
        </li>
        <li>
          <strong>Screenshot 4-6:</strong> supporting features that remove
          objections.
        </li>
        <li>
          <strong>Screenshot 7-10:</strong> secondary workflows, platform
          support, dark mode, widgets, or advanced use cases.
        </li>
      </ol>

      <h2>How to Use This List Without Copying</h2>
      <p>
        Pick three apps from this page: one in your category, one with a similar
        business model, and one with a visual style you respect. Write down the
        sequence, not the colors. The useful question is not &quot;how do I make
        mine look like this?&quot; It is &quot;what did they choose to explain first, and
        what did they postpone?&quot;
      </p>
      <p>
        To see more sets from your own category, open the{" "}
        <Link to="/app-store-screenshot-gallery">App Store screenshot gallery</Link>
        . It has the top 100 free apps of each category, with the full sets.
      </p>
    </BlogArticleShell>
  );
}
