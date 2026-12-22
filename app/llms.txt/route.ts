import { siteConfig } from "@/lib/data";
export const dynamic = "force-static";
export function GET() {
  return new Response(
    `# Meow Creative Haus
> Digital products & media for founders and businesses. Websites, AI systems and visual stories, with support after launch.

Canonical: ${siteConfig.url}/

## Useful pages
- [Work](${siteConfig.url}/work): grouped clients, builds and labelled concepts
- [Services](${siteConfig.url}/services): scope and capabilities
- [Before we start](${siteConfig.url}/#before-we-start): project questions and direct answers
- [Lab](${siteConfig.url}/lab): tools, motion studies and original art
- [Sirens Lounge & Bar](${siteConfig.url}/work/sirens): San Diego bar brand, pin-up crew characters, website (sirensloungenbar.com) and opening-week launch
- [BLUM rebrand](${siteConfig.url}/work/blum): Tender Moments Hebbal renamed BLUM International Preschool & Montessori; Hoovi mascot, print, walls, website (blum-edu.com)
- [Filmy AF](${siteConfig.url}/work/filmy-af): stage visuals for a monthly Bollywood party in the San Francisco Bay Area (instagram.com/filmy__af); ten screen loops, logo treatments, posters
- [Lychy Jelly](${siteConfig.url}/work/lychy-jelly): San Francisco desi EDM duo of Rushil and Diksha; VJ loops, mascots, concept films, one identity across Lychy Jelly, Filmy AF and Dil Se Rave
- [Dil Se Rave](${siteConfig.url}/work/dil-se-rave): desi rave community started by Lychy Jelly in November 2025; its story and stage visuals
- [Patherle build](${siteConfig.url}/work/patherle): selected interfaces, beta status
- [1ClickWebsite India build](${siteConfig.url}/work/1clickwebsite-india): alpha workflow exploration
- [meow.wild build](${siteConfig.url}/work/meow-wild): interactive cat scroll story
- [Journal](${siteConfig.url}/journal): writing and permanent archive links
- [Zine](${siteConfig.url}/tech-misc-larp): Tech / Misc / Larp archive and Issue 01
- [Tales of Meow](${siteConfig.url}/tales-of-meow): philosophical dialogue reels, watchable on the page
- [50 Shades of Meow](${siteConfig.url}/50-shades-of-meow): monthly series, a carousel and a data-sculpture reel with an original score
- [Studio notes](${siteConfig.url}/studio-notes-september-2026): September 2026
- [Studio notes Issue 02](${siteConfig.url}/studio-notes/opc-issue-02-build): how OPC Issue 02 got built, the Haus OS studio release
- [Studio Notes archive](${siteConfig.url}/studio-notes): permanent links to each issue
- [Updates](${siteConfig.url}/updates): complete dated release records
- [Skills](${siteConfig.url}/lab/skills): editable public skills
- [AI automation and marketing](${siteConfig.url}/ai-automation-digital-marketing-mangalore): retained service page
- [Privacy](${siteConfig.url}/privacy)
- [Extended reference](${siteConfig.url}/llms-full.txt)

Drafts, concepts and illustrative scenarios are labelled. Build pages do not assert ownership. Historical release statements describe their original date, not current capability. Source links are evidence of the linked record, not a performance guarantee.
`,
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=0, s-maxage=86400",
      },
    },
  );
}
