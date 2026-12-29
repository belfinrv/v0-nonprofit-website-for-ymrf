/**
 * Donation links.
 *
 * Every link here must come from YMRF's OWN Stripe account, the one that pays out to
 * YMRF's bank account. Never paste a Seventh Sense Labs link, and never reuse a
 * Scroggs tuition link: tuition is a payment for a service, not a donation.
 *
 * Online giving stays switched off (no Donate buttons anywhere) until `oneTime` is set.
 * Stripe only allows donor-chosen amounts on one-time gifts, so each monthly gift
 * is a separate link with a fixed amount.
 */
const links = {
  oneTime: "",
  monthly: [
    { amount: 10, url: "" },
    { amount: 25, url: "" },
    { amount: 50, url: "" },
  ],
}

const isStripeLink = (url: string) => /^https:\/\/(buy|donate)\.stripe\.com\/\w+$/.test(url)

export const EIN = "41-4236657"
export const oneTimeUrl = isStripeLink(links.oneTime) ? links.oneTime : null
export const monthlyGifts = links.monthly.filter((gift) => isStripeLink(gift.url))
export const donationsOpen = oneTimeUrl !== null
