import { siteConfig } from "@/lib/data";
import { workProjects } from "@/lib/work";
import { faqs } from "@/lib/faq";
export const dynamic = "force-static";
export function GET() {
  return new Response(
    `# Meow Creative Haus: extended reference

Meow Creative Haus designs digital products and media: websites, product interfaces, AI workflows, illustrations, social creative and video. Work can include design, implementation, launch preparation and agreed support after launch.
Canonical: ${siteConfig.url}/
Services: ${siteConfig.url}/services
Work: ${siteConfig.url}/work
Journal: ${siteConfig.url}/journal
Updates: ${siteConfig.url}/updates
Lab: ${siteConfig.url}/lab
AI automation and marketing: ${siteConfig.url}/ai-automation-digital-marketing-mangalore

## Work and status
${workProjects.map((p) => `- ${p.name}: ${p.description} Status: ${p.status}. ${siteConfig.url}/work/${p.slug}`).join("\n")}
- Filmy AF: Stage visuals for a monthly Bollywood party in the San Francisco Bay Area, run by Rushil and Diksha of Lychy Jelly (instagram.com/filmy__af). Ten screen loops, sixteen logo treatments, eight posters, five walk-in films. Status: Delivered December 2026. ${siteConfig.url}/work/filmy-af
- Lychy Jelly: San Francisco desi EDM duo of Rushil and Diksha (instagram.com/lychyjelly). VJ loops, mascots in motion, six concept films and one visual identity shared with Filmy AF and Dil Se Rave. Status: Ongoing. ${siteConfig.url}/work/lychy-jelly
- BLUM: Rebrand of Tender Moments Hebbal. Status: Live. ${siteConfig.url}/work/blum
- Sirens Lounge & Bar: San Diego bar brand, website and launch. Status: Live. ${siteConfig.url}/work/sirens

## Project questions
${faqs.map((f) => `### ${f.question}\n${f.answer}\n${siteConfig.url}${f.href}\n`).join("\n")}

## Reading and historical resources
Zine archive: ${siteConfig.url}/tech-misc-larp
Issue 01: ${siteConfig.url}/tech-misc-larp/issue-01
Tales of Meow: ${siteConfig.url}/tales-of-meow
50 Shades of Meow: ${siteConfig.url}/50-shades-of-meow
September studio notes: ${siteConfig.url}/studio-notes-september-2026
Studio Notes Issue 02, how OPC Issue 02 got built: ${siteConfig.url}/studio-notes/opc-issue-02-build
OPC Issue 02 release film (Lab): ${siteConfig.url}/lab#opc-issue-02
Studio Notes issue archive: ${siteConfig.url}/studio-notes
Public skills: ${siteConfig.url}/lab/skills

Drafts and concepts are not delivered results. Local creation dates do not establish publication. Build descriptions do not assert ownership. Historical release records retain their original wording and must be read in their dated context. Illustrative scenarios do not establish client outcomes.

## Contact
Email: ${siteConfig.email}
Phone: ${siteConfig.phoneDisplay}
Instagram: ${siteConfig.social.instagram}
LinkedIn: ${siteConfig.social.linkedinPersonal}
`,
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=0, s-maxage=86400",
      },
    },
  );
}
