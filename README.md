# DK3 Cattle Co. Website

The website for **DK3 Cattle Co.**, the Jacobs family's ranch in Osage County, Kansas (est. 2015).

It's a simple one-page site: plain HTML, CSS and a little JavaScript, with no build step. It has these sections:

- **Hero**: the leather DK3 logo over the family sunset photo
- **Services**: Cattle Work, Horse Work, and Hay & Pasture
- **Beef**: whole, half and quarter freezer beef (call for current pricing)
- **Hay for Sale**: round and small square bales (call for current pricing)
- **About Us**: the Jacobs family, with the ranch gate photo and the fall photo
- **Contact**: a service-area map, contact details, social links, and a request form that emails you

## Files

```
index.html        All the page content (text, links, form)
css/styles.css    Colors, fonts and layout
js/main.js        Mobile menu and the contact form
images/           Logo, DK3 brand, family photos, icons for browser tabs and phones
```

## Contact details

These all live in `index.html`. Use find-and-replace if any of them change:

| Detail | Current value |
|---|---|
| Email (contact card, contact form, Google business info) | `dk3cattleco2015@gmail.com` |
| Phone (contact card, Beef and Hay call buttons, Google business info) | `(785) 221-8778`, also written as `+17852218778` and `+1-785-221-8778` |
| Facebook (contact card, footer, Google business info) | `https://www.facebook.com/profile.php?id=61596343637200` |

Beef and hay have no listed prices, because they follow the market and the season. Visitors are asked to call or message for current pricing.

### Activating the contact form (one time)

The form uses [FormSubmit](https://formsubmit.co), a free service, to email requests to `dk3cattleco2015@gmail.com`. You don't need an account.

1. Send yourself a test request from the live site.
2. FormSubmit emails dk3cattleco2015@gmail.com an **activation link**. Check the spam folder if you don't see it.
3. Click the link. From then on every request arrives in the inbox, including that first test.

## Publishing for free with GitHub Pages

1. On GitHub, go to **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, then pick `main` and `/ (root)`, and click **Save**.
3. After a minute or two the site is live at **https://kaiserskim.github.io/dk3/**.

### Using your own domain (optional)

If you buy a domain such as `dk3cattleco.com`, add it under **Settings → Pages → Custom domain**. Then, in `index.html`, replace every `https://kaiserskim.github.io/dk3/` with your new address. It appears in the sharing preview tags and the Google business info near the top of the file.

## Previewing on your computer

Open `index.html` in a web browser. If you have Python installed, you can also run this inside the folder:

```
python3 -m http.server
```

Then visit http://localhost:8000.

## Credits

- Fonts: [Ultra](https://fonts.google.com/specimen/Ultra) and [Bitter](https://fonts.google.com/specimen/Bitter) from Google Fonts (SIL Open Font License)
- Icons: [Font Awesome Free](https://fontawesome.com) (CC BY 4.0)
- Photos and logos: © DK3 Cattle Co. / the Jacobs family
