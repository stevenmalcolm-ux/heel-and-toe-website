/* HOMEPAGE SLIDES (the pictures that fade in and out at the top of the home page)
   Copy a block to add a slide, delete a block to remove one, and move blocks to change the order.
   type "photo": shows a picture across the whole top of the page (the big words sit on top of it). Upload it to assets/img/ and put the file name in "image". Landscape photos work best.
   type "card": a colourful message card. "colour" can be red, blue, yellow, green or pink.
   "label" is the little sticker or button text, "link" is where it goes. */
window.SLIDES = [
  { type: "photo", image: "assets/img/hero-laugh.jpg", pos: "50% 40%", alt: "A child laughing, lying in the grass in the sun", caption: "every child", label: "Can we help your child?", link: "parents.html" },
  { type: "photo", image: "assets/img/hero-run.jpg", pos: "75% 50%", alt: "Runners taking part in a charity road race", title: "Run for us.", text: "Take on the Great North Run for Heel & Toe.", label: "Tell us you're in", link: "contact.html" },
  { type: "photo", image: "assets/img/hero-walk.jpg", pos: "50% 60%", alt: "A small child taking a step across a sunny park", caption: "the next step", label: "See the therapies", link: "therapies.html" },
  { type: "photo", image: "assets/img/hero-bake.jpg", pos: "50% 55%", alt: "Homemade cakes on a charity cake stall", title: "Bakes, boats and zips.", text: "Whatever you fancy, there's a way to help a child take their next step.", label: "Ways to help", link: "get-involved.html#fundraise" },
  { type: "photo", image: "assets/img/pool.jpg", pos: "50% 55%", alt: "The hydrotherapy pool, with a red footprint on the pool floor", caption: "the pool we want to build", label: "Give to the appeal", link: "https://www.justgiving.com/campaign/heelandtoehydrotherapyappeal", external: true }
];
// NOTE: the child, running and cake-stall photos are free stock photos (Unsplash and Pexels) used as holding images. Swap them for the charity's own photos, with consent, when you have them.
// A slide with "title" and "text" shows a bigger message card. A slide with just "caption" shows a small label.
