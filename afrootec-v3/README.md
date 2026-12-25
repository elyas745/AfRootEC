# How to edit (use any text editor; Ctrl+H or Ctrl+F helps)
- Contact details: top of assets/app.js
- Course: in the page, copy everything from <!-- COURSE START --> to <!-- COURSE END -->, paste it below, edit the words.
  For the contact form, also add a line in contact/index.html: <option value="my-course" data-dep="computer">My Course</option>
  and use ?course=my-course in that card's button link.
- Instructor: copy from <!-- INSTRUCTOR START --> to <!-- INSTRUCTOR END -->. Remove the "tag" line once the details are real.
  Photo: put it in assets/photos and replace 👤 with <img src="../assets/photos/name.jpg" alt="Name">
  (in the instructors folder use ../../assets/photos/name.jpg).
- Repeat changes in en, ps and fa. The home, courses and department pages each have their own copy of the cards.

## Also
- View locally: double-click index.html.
- Hidden sections (photos, feedback, projects): delete the word "hidden" on the home page of each language.
- Hours and social links: top of assets/app.js.

## Put it online (Netlify, Cloudflare Pages or GitHub Pages)
1. Replace YOUR-DOMAIN.example with your real domain in ALL files (use "Search and replace in files").
2. Netlify: create an account, choose manual deploy and drag this folder in.
   Cloudflare Pages: create a Pages project with direct upload and upload this folder.
   GitHub Pages: put these files in a repository and turn on Pages. Use a custom domain so 404.html links work.
3. Add your domain in the host's settings, set the DNS records it shows, and check that the address starts with https://
4. Test the contact form on a phone.
