/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://trungtamdientuhalen.com.vn',
    generateRobotsTxt: true, // will generate /robots.txt and include sitemap automatically
};
  