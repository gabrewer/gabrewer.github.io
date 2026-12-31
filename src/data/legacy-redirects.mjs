// Exact article paths from the Eleventy sitemap built at gabrewer-old-site@b897ec9.
const destinations = {
  '/2012/02/asp-net-web-api-replaces-wcf-web-api': '/blog/asp-net-web-api-replaces-wcf-web-api/',
  '/2012/02/cool-development-utility-smtp4dev': '/blog/cool-development-utility-smtp4dev/',
  '/2012/02/powershell-quick-reference-guides-and-cheat-sheets': '/blog/powershell-quick-reference-guides-and-cheat-sheets/',
  '/2012/05/visual-studio-11-beta-dark-theme-using-white-background-fix': '/blog/visual-studio-11-beta-dark-theme-using-white-background-fix/',
  '/2012/05/windows-server-2012-rc-and-window-8-release-preview-are-now-available-plus-vs-2012': '/blog/windows-server-2012-rc-and-window-8-release-preview-are-now-available-plus-vs-2012/',
  '/2012/07/windows-8-installed-on-lenovo-w520-finally': '/blog/windows-8-installed-on-lenovo-w520-finally/',
  '/2012/12/passing-values-from-your-asp-net-mvc-controller-to-javascript': '/blog/passing-values-from-your-asp-net-mvc-controller-to-javascript/',
  '/2012/12/unable-to-open-database-project-after-upgrading-to-sql-server-2012-sp1': '/blog/unable-to-open-database-project-after-upgrading-to-sql-server-2012-sp1/',
  '/2013/01/misleading-error-in-cluster-validation-wizard': '/blog/misleading-error-in-cluster-validation-wizard/',
  '/2013/02/asp-net-and-web-tool-2012-2-released-today': '/blog/asp-net-and-web-tool-2012-2-released-today/',
  '/2013/02/node-js-jquery-and-mocha-on-windows-8-x64-and-powershell': '/blog/node-js-jquery-and-mocha-on-windows-8-x64-and-powershell/',
  '/2013/02/web-platform-installer-crash-when-viewing-products-or-applications': '/blog/web-platform-installer-crash-when-viewing-products-or-applications/',
  '/2013/03/cisco-nexus-1000v-for-microsoft-hyper-v-beta-program-and-webinar': '/blog/cisco-nexus-1000v-for-microsoft-hyper-v-beta-program-and-webinar/',
  '/2013/04/nice-javascript-library-for-formating-numbers-and-currency': '/blog/nice-javascript-library-for-formating-numbers-and-currency/',
  '/2013/08/my-first-pull-request-webapicontrib-formatting-collectionjson': '/blog/my-first-pull-request-webapicontrib-formatting-collectionjson/',
  '/2014/05/cool-development-utility-xip-io': '/blog/cool-development-utility-xip-io/',
  '/2014/09/setting-an-ip-address-using-netsh': '/blog/setting-an-ip-address-using-netsh/',
  '/2014/11/display-collection+json-in-the-browser': '/blog/display-collection-json-in-the-browser/',
  '/2014/12/chocolatey-kickstarter-funded-a-list-of-my-current-packages': '/blog/chocolatey-kickstarter-funded-a-list-of-my-current-packages/',
  '/2015/05/visualstudio-code-fix-for-icons-not-appearing': '/blog/visualstudio-code-fix-for-icons-not-appearing/',
  '/2016/05/random-stuff-i-want-to-remember': '/blog/random-stuff-i-want-to-remember/',
  '/2018/08/learning-current-angular-tool-best-practices': '/blog/learning-current-angular-tool-best-practices/',
  '/2024/01/dotnet-aspire-with-dapr-and-secret-store': '/blog/dotnet-aspire-with-dapr-and-secret-store/',

  '/archive': '/blog/',
  '/useful_links/2024-10-26-links-10-slash-26-slash-2024': '/links/2024-10-26/',

  // Keep the aliases already restored in PR #16.
  '/misleading-error-in-cluster-validation-wizard': '/blog/misleading-error-in-cluster-validation-wizard/',
  '/useful_links': '/links/',
  '/useful_links/5': '/links/5/',
};

export const legacyRedirects = Object.fromEntries(
  Object.entries(destinations).map(([from, destination]) => [from, { status: 301, destination }]),
);
