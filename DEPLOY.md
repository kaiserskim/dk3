# Going live at dk3cattle.co

These are step-by-step instructions to buy **dk3cattle.co** on Namecheap and host the site free on Cloudflare Pages.

Cloudflare and Namecheap change their dashboards from time to time. If a button name doesn't match exactly, look for the closest match.

---

## Part 1: Buy dk3cattle.co on Namecheap (about 10 minutes)

1. Go to **namecheap.com**, type `dk3cattle.co` in the search box, and search.
2. Make sure the result says **dk3cattle.co**. That's **.co**, not .com or .com.co. Click **Add to cart**, then **Checkout**.
3. On the checkout page:
   - **Check the renewal price.** A .co domain is often cheap the first year and costs more to renew, so know what next year will cost.
   - **Auto-renew:** turn it **ON** so the domain never expires by accident.
   - **Domain privacy:** turn it **ON** if offered. It's free at Namecheap and keeps your home address and phone private.
   - **Skip all add-ons:** PremiumDNS, SSL certificates, hosting, website builders, and email. Cloudflare provides what you need for free.
4. Create your Namecheap account (or log in), and pay.
5. **Important:** watch your inbox for an email from Namecheap asking you to **verify your contact email**, and click the link. Unverified domains get suspended after 15 days.

> Tip: people sometimes type ".com" out of habit. If **dk3cattle.com** is also available, it's worth buying so it can forward to dk3cattle.co. This is optional.

---

## Part 2: Add dk3cattle.co to Cloudflare (about 10 minutes)

1. Go to **dash.cloudflare.com** and sign up for a free account, then verify your email.
2. Click **Add a domain** (it may say **Onboard a domain** or **Add a site**).
3. Enter `dk3cattle.co` and continue. If it asks how to find DNS records, pick the quick scan.
4. Choose the **Free** plan. Scroll down, because the paid plans are listed first.
5. Cloudflare lists the DNS records it found. **Delete any that point to Namecheap's parking page**, such as a `CNAME` named `www` pointing to `parkingpage.namecheap.com`. Cloudflare creates the right records in Part 5.
6. Continue until Cloudflare shows **two nameservers**, which look like `something.ns.cloudflare.com`. **Keep this tab open.**

---

## Part 3: Point Namecheap to Cloudflare (5 minutes, then a wait)

1. In a new tab, log in to Namecheap and go to **Domain List**, then click **Manage** next to **dk3cattle.co**.
2. In the **Nameservers** section, change the dropdown from **Namecheap BasicDNS** to **Custom DNS**.
3. Paste the two Cloudflare nameservers into the two boxes, then click the **green checkmark** to save.
4. Go back to the Cloudflare tab and click **Check nameservers now** (or **Continue**). You can skip any optional settings it offers.

The switch often takes under an hour, but it can take up to 24–48 hours. Cloudflare emails you when **dk3cattle.co is active**. You can do Part 4 while you wait.

- If **DNSSEC** is turned on in Namecheap's **Advanced DNS** tab, turn it off. It's off by default.
- Namecheap's own email forwarding stops working after this switch. Use Cloudflare's version instead (see Part 6).

---

## Part 4: Put the website on Cloudflare Pages (about 10 minutes)

1. In the Cloudflare left sidebar, click **Workers & Pages**. It may sit under a heading called **Compute**.
2. Click **Create** (or **Create application**).
3. Pick the **Pages** tab, then **Import an existing Git repository** (or **Connect to Git**).
   - If you only see a "Workers" setup, look for a link like *"Looking to deploy Pages? Get started."*
4. Click **Connect GitHub**. In the GitHub window that opens:
   - Sign in to the account that owns **kaiserskim/dk3**.
   - Choose **Only select repositories**, pick **dk3**, then click **Install & Authorize**.
5. Back in Cloudflare, select **dk3** and click **Begin setup**.
6. Enter these settings exactly:

   | Setting | Enter |
   |---|---|
   | Project name | `dk3cattle` |
   | Production branch | `main` |
   | Framework preset | **None** |
   | Build command | *leave blank* (if it requires something, type `exit 0`) |
   | Build output directory | *leave blank* (if it requires something, type `/`) |

7. Click **Save and Deploy**. The deploy takes about a minute.
8. Open **https://dk3cattle.pages.dev** and check that the site looks right. This address keeps working as a backup.

---

## Part 5: Connect dk3cattle.co to the site (after Cloudflare says Active)

1. Go to **Workers & Pages**, open the **dk3cattle** project, then the **Custom domains** tab.
2. Click **Set up a custom domain**, enter `dk3cattle.co`, and click **Continue**, then **Activate domain**.
3. Click **Set up a custom domain** again, enter `www.dk3cattle.co`, and activate it the same way.
4. Both domains show **Initializing** at first, then **Active**. The padlock (https) certificate is set up automatically, usually within minutes, though it can take up to 24 hours.
5. Go to your **dk3cattle.co** domain in Cloudflare, then **SSL/TLS → Edge Certificates**, and turn on **Always Use HTTPS**.
6. *(Recommended)* Go to **Rules**, click **Create rule**, then **Redirect Rule**, and use the template **"Redirect from WWW to root"**. That sends anyone who types www.dk3cattle.co to dk3cattle.co.

Now visit **https://dk3cattle.co**. Your site is live.

---

## Part 6: Finishing up

1. **Activate the contact form.** On https://dk3cattle.co, fill out the Request Service form with your own info and send it. FormSubmit emails **dk3cattleco2015@gmail.com** an activation link. Check spam, then click it. After that, every request arrives in that inbox. If you already activated the form on the old GitHub address, you may still get one new activation email for the new domain, so click that one too.
2. **Turn off the old GitHub Pages copy.** In the GitHub repo, go to **Settings → Pages**, set **Source** to **None** (or click **Unpublish site**).
3. **Facebook:** add `https://dk3cattle.co` as the website in your page's info.
4. **Optional, free @dk3cattle.co email:** in Cloudflare, go to **dk3cattle.co**, then **Email → Email Routing**. Create an address like `info@dk3cattle.co` that forwards to your Gmail.

## Making changes later

Any change saved to the `main` branch on GitHub is published to dk3cattle.co automatically within about a minute. There's nothing to re-upload.
