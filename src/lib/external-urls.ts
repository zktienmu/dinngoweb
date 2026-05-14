// Single source of truth for every external link on the site.
// Treat any change here as security-sensitive: a typo or hostile swap
// here propagates to the entire site and ships to dinngo.co.

export const URLS = {
  portus: "https://www.portus.xyz",
  furucombo: "https://furucombo.app",
  furucomboDocs: "https://docs.furucombo.app",
  protocolink: "https://protocolink.com",
  protocolinkDocs: "https://docs.protocolink.com",
  github: "https://github.com/dinngo",
  careersApply:
    "https://portusxyz.notion.site/Portus-is-hiring-1b5b01de1bc4802b9737c411056e77e7",
  contactEmail: "mailto:support@dinngo.co",
} as const;
