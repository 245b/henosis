/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://henosis.example.com",
  generateRobotsTxt: true,
  exclude: ["/og"],
};
