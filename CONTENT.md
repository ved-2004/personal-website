# Updating the site

Edit the site in Notion: **Personal Web**, then **Site (new website)**. Changes show about
about 1 minute later (reload twice), with no redeploy.

| Section | Columns that matter |
|---|---|
| Setting | Name is the setting (Name, Identity, Description, Email); Body is the value |
| Link | Name, Link. Footer and Home links; an empty Link is hidden |
| Page | Name is the page; Body is the text under its heading (Home: the intro) |
| Now | Date `2026-11`, Body as a `- ` list |
| News | Name is the line, Date, Link |
| Experience | Name company, Subtitle role, Extra place, When, Summary (Home), Body, Stack |
| Research | Group featured or compact, When, Subtitle, Summary (Home), Body, Links, Extra chart |
| Project | Group main or earlier, When, Subtitle, Summary, Extra (short Home line), Body, Links |
| Timeline | Group education or work, Subtitle place, Date start, End, When (replaces dates), Body |
| Publication | Name title, Subtitle authors, Summary venue, Link |
| Honor | Name (not shown on any page right now) |
| CV | Name, Summary, Link (paste the Drive link; set sharing to anyone with the link) |
| Writing, Life | Name, Date, Summary, Link. No Link means the post is the Notion page's own text |

**Moving projects:** use the database views. In "Projects: drag between sections", drag a card to
`main` (large, at the top) or `earlier` ("More builds"). In "Projects: order", change `Order`
(lowest first; gaps like 10, 20, 30 make inserting easy). `Home` 1, 2, 3 puts a project on Home.

- **Show** unticked hides a row. **Order** sorts. **Home** (1, 2, 3...) puts research and projects on Home.
- Links: one `Label | https://...` per line. Body takes Markdown.
- Photos, navigation labels, section headings and the design are still in code.
- 
`content/` is only the fallback copy used when Notion cannot be read.

## Library (from Notion)

Shows only rows of the **Resources** database with **On site** or **Favourite** ticked.

| In Notion | On the site |
|---|---|
| Status: Queue | "On my reading list" |
| Status: Now | "Currently reading" |
| Status: Done | "Read" |
| Progress (0 to 100) | progress bar, only while Status is Now |
| Favourite | "Favourite" tag |
| Title, Type, Area, Source, Year, Link, Takeaway | shown on the tile; public |

Connect your integration to Resources (`...`, Connections). Without it the page shows the
copy in `content/library/`. The text under the heading is the Page row named Library.

## Rules for facts

Set on Nov 27, 2026:

1. RLVR numbers come from the report in the RLVR repo, and nowhere else.
2. Other facts follow the newest research CV, then the resumes. Where a newer version
   dropped or softened a claim, do not bring the older one back.
3. Every number needs its context: metric, dataset, model, baseline.
4. Say what was yours and what was the team's.
5. No em dashes. Write date ranges with "to".

## Drafting from Notion (optional)

```bash
NOTION_TOKEN=... npm run sync-notion
```

Writes drafts to `content/_generated/`, which the site does not read, so nothing is
overwritten. It shows numbers only for rows marked **Facts: Ready** with no open
questions. Most rows are not marked Ready yet, so most drafts will be title only.
The token needs an integration with access to The Work. Never commit it.
