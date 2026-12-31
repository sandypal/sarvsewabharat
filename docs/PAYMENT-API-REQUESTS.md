# Payment API: changes the website needs

The website is a static site. It sends donations to `POST https://sarvsewabharat.org/api/api/payment/initiate` and redirects the donor to the returned `payment_url`. Requests are listed in order of value.

## What the website sends today

```json
{
  "name": "", "email": "", "phone": "", "pan": "", "city": "", "state": "",
  "cause": "shiksha-sankalp", "message": "", "amount": 1000
}
```

It expects `{ "status": "success", "payment_url": "…" }`, or an error with a `message` that can be shown to the donor. After payment it expects `/donate/success/?txnid=…` or `/donate/fail/?txnid=…`.

Current causes: `shiksha-sankalp`, `sarv-sewa-life-savers`, `shakti-sankalp`, `run-for-sindhu`, `operation-sindoor`, `sansad-darshan-yatra`.

**New:** when a donor arrives from a supporter's link, `message` starts with a line such as `Fundraiser: Asha's birthday`. Nothing needs to change for this to work, but please confirm the field's maximum length and that the team can see it.

## 1. Accept two more causes

- `where-needed-most`
- `social-work-internship`

**Done when:** a small test payment succeeds for each.

## 2. Report confirmed donations to Google Analytics

Send a GA4 `purchase` event from the server, using the Measurement Protocol, after the gateway confirms the payment and its signature has been checked.

- `transaction_id`: the gateway transaction ID, sent once only
- `value` and `currency`: `INR`
- `items`: one item with the cause as `item_id`

To link the donation to the visit that led to it, the website must also send the visitor's GA `client_id`. Please tell us which field name to use. Keep the API secret on the server, and never send a name, email, phone number or PAN to Google.

## 3. Totals for each cause

`GET /causes/totals`, public, cached for about 5 minutes:

```json
{ "shiksha-sankalp": { "raised": 0, "donors": 0, "updated": "2027-01-15T10:00:00+05:30" } }
```

Count confirmed payments only and subtract refunds. Allow a start date, so each campaign counts from its own launch. Do not return donor names. The team also needs a way to add UPI and bank donations.

## 4. Thank-you message and 80G receipt

- Email a thank-you within 5 minutes of confirmation, with the amount, cause and transaction ID.
- If a valid PAN was given, send the 80G receipt. A chartered accountant must approve its wording and form number.
- Please confirm what is sent today. The website tells donors who give a PAN that the receipt will come by email.
- Do any emails or receipts load `https://sarvsewabharat.org/logo.png`? That file is no longer part of the new website.

## 5. Monthly donations

- Does the current Easebuzz account support UPI AutoPay or card mandates?
- If so, we need: start a mandate with amount and cause, notify the donor before each charge, handle failed charges, and let the donor cancel.

## 6. Security checks

- Verify the gateway's signature on every callback.
- Limit repeated requests to the payment and contact endpoints.
- Do not write PANs to logs.
