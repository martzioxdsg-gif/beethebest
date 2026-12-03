# 31 · Technical SEO

Use the section that matches the actual brief. Record the artifact revision, evidence and result. Treat example-specific decisions as acceptance criteria for that case. Mark an absent surface N/A and unavailable evidence UNVERIFIED.

## Shared acceptance criteria

3001. Verify intended indexability.
3002. Request the public homepage URL and verify that its HTTP status matches the documented canonical or redirect policy.
3003. Check canonical URL.
3004. Inspect an internal homepage link and verify its resolved destination is discoverable in a real anchor href.
3005. Compare metadata with visible content.
3006. Inspect server-rendered content.
3007. Check sitemap membership.
3008. Check robots and metadata agreement.
3009. Check duplicate variants.
3010. Record required Search Console verification.

## URL normalization

3011. Resolve HTTP entry URLs to the approved HTTPS host.
3012. Check the www and apex host policy on a deep link.
3013. Preserve meaningful query state across a canonical-host redirect.
3014. Normalize trailing slash variants to the declared route policy.
3015. Avoid redirecting a missing legacy item to an unrelated homepage.
3016. Keep permanent redirects to a single practical hop after migration.
3017. Return a final destination that does not redirect back to its source.
3018. Compare URL-encoded and decoded path variants for the same resource.
3019. Check uppercase path variants do not expose an unintended duplicate.

## Faceted navigation

3020. Keep internal search results out of the index when required by the inventory.
3021. Make the first page of a category reachable without a filter parameter.
3022. Provide a distinct landing URL only for approved indexable filter combinations.
3023. Check a multi-select filter URL against the faceted crawl policy.
3024. Keep sort-only permutations out of submitted sitemaps.
3025. Verify a zero-result filter has a deliberate status and indexing decision.
3026. Prevent tracking parameters from creating alternate canonical targets.
3027. Check that pagination links remain usable without a client click handler.
3028. Test the final page boundary in an empty category.

## International pages

3029. Verify reciprocal alternate-language references between localized siblings.
3030. Use a valid language code in each hreflang value.
3031. Keep alternate-language targets on their intended locale.
3032. Check regional codes for the approved language-country pairs.
3033. Ensure each indexable locale has a self-consistent canonical choice.
3034. Keep a neutral language selector reachable without geolocation.
3035. Test that a crawler requesting a locale is not forced into another by IP.
3036. Point a default-language alternative to a working fallback where used.
3037. Remove alternates for translations withdrawn from publication.

## Rendering

3038. Confirm the primary article body is available in the fetched HTML or verified rendered output.
3039. Compare title content before and after client hydration.
3040. Ensure a loading skeleton does not become the full crawled document.
3041. Test a product link with a direct URL request from a fresh session.
3042. Expose destination URLs in ordinary anchor href attributes.
3043. Keep essential navigation reachable when consent is declined.
3044. Check lazy-loaded descriptions can be retrieved without a simulated gesture.
3045. Detect a soft 404 that renders a not-found message under a success status.
3046. Inspect the HTML returned by the edge cache for the intended page identity.

## Robots controls

3047. Test the robots file at the production origin root.
3048. Check specific crawler groups against the intended allow/disallow paths.
3049. Verify a live noindex directive is fetchable by the intended crawler.
3050. Check X-Robots-Tag on an excluded downloadable PDF.
3051. Remove staging-wide noindex from approved production templates.
3052. Verify deployment previews remain protected when publicly reachable.
3053. Inspect the robots policy for required rendering resources.
3054. Check that private customer documents require actual access controls.
3055. Confirm a formerly blocked URL can be recrawled when its visibility changes.

## Sitemaps

3056. Include only absolute canonical locations in a submitted URL sitemap.
3057. Keep each sitemap within the applicable URL-count limit.
3058. Check uncompressed sitemap size against the applicable format limit.
3059. Set lastmod from a meaningful content revision.
3060. Verify sitemap indexes reference reachable sitemap files.
3061. Check XML escaping of URLs containing ampersands.
3062. Remove retired pages from generated sitemap batches.
3063. Separate localized inventory counts to locate missing language coverage.
3064. Compare submitted product URLs with the live published product inventory.

## Structured data

3065. Match an offer's structured price with the visible purchase price.
3066. Use the currency of the offer actually displayed.
3067. Keep structured availability in sync with inventory state.
3068. Identify the publisher explicitly in article metadata.
3069. Expose the same visible breadcrumb sequence in breadcrumb markup.
3070. Remove review markup when its supporting review content is absent.
3071. Test the deployed structured object in the target consumer's validator.
3072. Keep variant-specific product identifiers tied to the correct offer.
3073. Check the structured image URL returns an accessible image resource.

## Discovery network

3074. Count orphaned priority pages against the approved content inventory.
3075. Trace a crawlable path from the primary navigation to a new category.
3076. Link a retired documentation version to its current replacement.
3077. Use distinguishing anchor text for two similarly named product editions.
3078. Check internal references that still point through an obsolete redirect.
3079. Avoid a circular next-page navigation pair in long archives.
3080. Provide a text link to a view otherwise opened from a canvas hotspot.
3081. Inspect links generated in translated footers for route mismatches.
3082. Record depth from a crawl entry point to a key conversion page.

## Editorial metadata

3083. Give distinct product editions distinguishable title text.
3084. Keep the page headline aligned with its actual search intent.
3085. Match an article's update date to the latest substantive revision.
3086. Flag stale years in high-traffic guide titles.
3087. Avoid publishing identical placeholder descriptions across a template.
3088. Check a social preview image can be retrieved independently of authentication.
3089. Verify image alt text identifies the useful subject in context.
3090. Keep session-specific user names out of public page titles.
3091. Use a stable organization identity on the official about page.

## Migration monitoring

3092. Map each high-value legacy path before switching the domain.
3093. Collect a pre-migration sample of landing-page traffic by URL.
3094. Test old backlinks against the new destination mapping.
3095. Keep previously verified search properties available to the monitoring owner.
3096. Compare server-side crawler response distributions after cutover.
3097. Identify newly introduced 5xx routes in the public crawl sample.
3098. Audit canonical tags for accidental references to the retired domain.
3099. Check the removal date of any temporary maintenance response.
3100. Assign a follow-up check for newly excluded URLs reported by the search platform.
