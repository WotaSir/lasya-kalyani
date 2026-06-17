# Lasya Kalyani — Website

Online Bharathanatyam classes website for Lasya Kalyani (Arya Kalyani).

## How to open
Just open `index.html` in VS Code, or use the "Live Server" extension to preview it properly (recommended, since some browsers restrict local video playback without a server).

## Folder structure
```
index.html        → main page
style.css         → all styling (black & gold theme)
script.js         → interactivity (mute toggle, gallery lightbox, form)
assets/images/    → logo, instructor photo, stage photos, video thumbnails
assets/videos/    → hero video + 4 story clips
```

## ⚠️ One setup step required: EmailJS (Enquiry Form)

The enquiry form is built to send emails using **EmailJS** (a free service), since this
is a static website with no backend server. Right now it has placeholder keys, so the
form will show a friendly message instead of actually sending until you finish this
setup — it takes about 5 minutes.

### Steps:
1. Go to **https://www.emailjs.com** and sign up using `lasyakalyani15@gmail.com`.
2. In the dashboard, go to **Email Services** → Add a new service → connect your Gmail
   (`lasyakalyani15@gmail.com`). Copy the **Service ID** it gives you.
3. Go to **Email Templates** → Create a new template. In the template body, use these
   variables so it pulls form data automatically:
   ```
   {{from_name}}
   {{from_email}}
   {{from_phone}}
   {{age_group}}
   {{message}}
   ```
   Copy the **Template ID**.
4. Go to **Account → General** → copy your **Public Key**.
5. Open `script.js`, find this section near the bottom:
   ```js
   const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
   const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
   const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
   ```
   Replace the three placeholder strings with the values you copied.
6. Save, refresh the page, and test the form — submissions will now land in
   `lasyakalyani15@gmail.com`.

## Contact details already wired into the site
- Email: lasyakalyani15@gmail.com
- WhatsApp: +91 85904 70990 (floating button + footer + hero button)
- Instagram: @lasyakalyanii

## Adding more photos/videos later
The "Stories & Moments" gallery has two "More soon" placeholder slots — to add a new
video, drop the file into `assets/videos/`, then copy one of the existing
`<button class="story-card" data-video="...">` blocks in `index.html` and update the
file path. Same idea for photos using the `.story-card--photo` block.
