# How to edit (use any text editor; Ctrl+H or Ctrl+F helps)
- Contact details: top of assets/app.js
- Course: in the page, copy everything from <!-- COURSE START --> to <!-- COURSE END -->, paste it below, edit the words.
  For the contact form, also add a line in contact/index.html: <option value="my-course" data-dep="computer">My Course</option>
  and use ?course=my-course in that card's button link.
- Instructor: copy from <!-- INSTRUCTOR START --> to <!-- INSTRUCTOR END -->. Remove the "tag" line once the details are real.
  Photo: put it in assets/photos and replace 👤 with <img src="../assets/photos/name.jpg" alt="Name">
  (in the instructors folder use ../../assets/photos/name.jpg).
- Repeat changes in en, ps and fa. The home, courses and department pages each have their own copy of the cards.
