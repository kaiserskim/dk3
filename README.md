# DK3 Cattle Co. Website

The website for **DK3 Cattle Co.**, the Jacobs family's ranch in Osage County, Kansas (est. 2015).

It's a simple one-page site: plain HTML, CSS and a little JavaScript, with no build step. It has these sections:

- **Hero**: the leather DK3 logo over the family sunset photo
- **Services**: Cattle Work, Horse Work, and Hay & Pasture
- **Hay for Sale**: round and small square bales, with prices
- **About Us**: the Jacobs family, with the ranch gate photo and the fall photo
- **Contact**: a service-area map, contact details, social links, and a request form that emails you

## Files

```
index.html        All the page content (text, links, form)
css/styles.css    Colors, fonts and layout
js/main.js        Mobile menu and the contact form
images/           Logo, DK3 brand, family photos, icons for browser tabs and phones
```

## Before going live: replace the placeholders

Open `index.html` and use your editor's find-and-replace for each of these:

| Find | Replace with | Where it appears |
|---|---|---|
| `dk3cattleco@example.com` | Your real email | Contact form, contact card, Google business info |
| `(785) 555-0123` and `+17855550123` and `+1-785-555-0123` | Your phone number | Contact card (tap-to-call), Google business info. To leave the phone off the site, delete the phone `<li>` in the contact card. |
| `https://www.facebook.com/your-page-name` | Your Facebook page address | Contact card, footer, Google business info |
| `https://www.instagram.com/your-account-name` | Your Instagram address | Contact card, footer. If you don't use Instagram, delete those two links. |
| `$XX` | Your hay prices | The two price tags in the Hay for Sale section |

### Turning on the contact form

The form uses [FormSubmit](https://formsubmit.co), a free service, to email requests to you. You don't need an account.

1. Replace `dk3cattleco@example.com` in the form's `action="https://formsubmit.co/..."` line with your email. (The find-and-replace above takes care of this.)
2. Publish the site, then send yourself a test request from the live page.
3. FormSubmit emails you a one-time **activation link**. Click it, and from then on every request arrives in your inbox.

Until a real email is set, the form politely tells visitors it isn't connected yet and doesn't send anything.

## Publishing for free with GitHub Pages

1. Merge this work into the `main` branch.
2. On GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then pick `main` and `/ (root)`, and click **Save**.
4. After a minute or two the site is live at **https://kaiserskim.github.io/dk3/**.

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
