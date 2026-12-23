# Disconnect the old SEO/analytics login without deleting data

Old login: sandipdpatel2189@gmail.com
New login requested by the owner: sandippatel250489@gmail.com
Site: thecalculatorshouse.com

No account access, DNS, property deletion or invitations were changed by this code-removal task.

## Google Search Console

1. Sign in with the new email. Add the Domain property `thecalculatorshouse.com` and verify it with its own DNS TXT token.
2. Confirm the new email is a **verified owner**, not merely a delegated owner. The old property was verified through the domain-name provider, as observed in its settings.
3. From Settings > Users and permissions, inspect the old user's ownership-verification details. In the DNS provider, remove only the exact token belonging to the old user; preserve the new owner's token and other DNS/mail records.
4. Remove the old user's access where offered. In the old login, Settings > Remove property removes it from that account's list. Removing the list entry alone does not revoke DNS-based verification.

Official references:
- https://support.google.com/webmasters/answer/7687615?hl=en
- https://support.google.com/webmasters/answer/9357768?hl=en

## Bing Webmaster Tools

1. Sign up/sign in to Bing Webmaster Tools with the new email first.
2. In the old login, select the site > User management > Add user. Add the new email as Administrator for the whole site's access scope.
3. Sign in as the new email and confirm the site and Administrator access are available. Then use User management to remove the old user's access, where permitted.
4. If the old account is the original verified owner, inspect the site's verification method and establish independent verification for the new account before retiring the old verification token or old account's site entry. Do not use Content Removal/URL Blocking to disconnect an account.

Official reference:
- https://www.bing.com/webmasters/help/how-to-add-users-to-your-site-account-d5d00364

## Google Analytics 4

Observed account: The Calculators House (410348756), property 556935523. The old email was the sole account-level Administrator.

1. In the old login, Admin > Account access management > + > Add users.
2. Enter the new email and grant Administrator access to this account. Confirm the intended account before saving.
3. Sign in as the new email and verify access to the correct account/property and historical data.
4. From the new Administrator login, Account access management > old email > Remove. Account-level access is inherited by its properties, so handle the old account-level grant rather than only a property-level grant.
5. Do not put the account/property/data stream in Trash to transfer access. The last account Administrator cannot remove themselves without another Administrator.

Official reference:
- https://support.google.com/analytics/answer/9305788?hl=en

## Deployment boundary

The code removal is local only. The live site keeps its currently deployed tracker until a later authorized deployment. Remove the old NEXT_PUBLIC_GA_ID hosting variable if present during that release; the removed application code no longer reads it. Changing the login alone does not require a new GA4 measurement ID for the same property. Tracking is intentionally absent in this local candidate; reintegration needs a separate request.
