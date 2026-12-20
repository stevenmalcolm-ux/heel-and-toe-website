/* HOMEPAGE SLIDES (the pictures that fade in and out at the top of the home page)
   Copy a block to add a slide, delete a block to remove one, and move blocks to change the order.
   type "photo": shows a picture. Upload it to assets/img/ and put the file name in "image". Landscape photos work best.
   type "card": a colourful message card. "colour" can be red, blue, yellow, green or pink.
   "label" is the little sticker or button text, "link" is where it goes. */
window.SLIDES = [
  { type: "photo", image: "assets/img/pool.jpg", alt: "The hydrotherapy pool, with a red footprint on the pool floor", caption: "the pool we want to build", label: "Give to the appeal", link: "https://www.justgiving.com/campaign/heelandtoehydrotherapyappeal", external: true },
  { type: "photo", image: "assets/img/children.jpg", alt: "Children who Heel & Toe supports", caption: "why we do it", label: "Can we help your child?", link: "parents.html" },
  { type: "card", colour: "red", title: "Run for us.", text: "Take on the Great North Run for Heel & Toe.", caption: "your next challenge", label: "Tell us you're in", link: "contact.html" },
  { type: "card", colour: "blue", title: "Zips, boats and bakes.", text: "Whatever you fancy, there's a way to help a child take their next step.", caption: "fundraise with us", label: "Ways to help", link: "get-involved.html#fundraise" }
];
