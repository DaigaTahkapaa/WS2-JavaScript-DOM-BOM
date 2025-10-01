const images = [
  {
    src: "images/cedric-vt-IuJc2qh2TcA-unsplash.jpg",
    photographer: "Cédric VT",
    profileUrl: "https://unsplash.com/@cedric_photography?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    imageUrl: "https://unsplash.com/photos/silver-tabby-cat-IuJc2qh2TcA?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    description: "Young tabby cat with striking green eyes on background of clear blue sky"
  },
  {
    src: "images/kabo-BHJs5TZ-Nt0-unsplash.jpg",
    photographer: "Kabo",
    profileUrl: "https://unsplash.com/@kabofoods?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    imageUrl: "https://unsplash.com/photos/orange-and-white-tabby-cat-BHJs5TZ-Nt0?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    description: "Ginger and cream fur cat on pink background licking it's nose"
  },
  {
    src: "images/jan-kopriva-IZ7W626JoQs-unsplash.jpg",
    photographer: "Jan Kopřiva",
    profileUrl: "https://unsplash.com/@jxk?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    imageUrl: "https://unsplash.com/photos/brown-and-white-tabby-cat-IZ7W626JoQs?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    description: "A brown and beige tabby cat with amber eyes"
  },
  {
    src: "images/kari-shea-FilM6ng7VGQ-unsplash.jpg",
    photographer: "Kari Shea",
    profileUrl: "https://unsplash.com/@karishea?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    imageUrl: "https://unsplash.com/photos/gray-tabby-cat-FilM6ng7VGQ?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    description: "Dark tabby cat with green eyes and brown nose"
  },
  {
    src: "images/the-lucky-neko-tUTlUel_Nvs-unsplash.jpg",
    photographer: "The Lucky Neko",
    profileUrl: "https://unsplash.com/@theluckyneko?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    imageUrl: "https://unsplash.com/photos/white-and-black-kitten-on-white-textile-tUTlUel_Nvs?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    description: "A playful tabby kitten with a white chest"
  },
  {
    src: "images/melanie-andersen-da0u7-jIVrc-unsplash.jpg",
    photographer: "Melanie Andersen",
    profileUrl: "https://unsplash.com/@frolleinandersen?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    imageUrl: "https://unsplash.com/photos/orange-tabby-cat-on-white-and-black-cat-print-ceramic-mug-da0u7-jIVrc?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    description: "Orange tabby cat with eyes gently closed, soaking in the warmth of the sun"
  },
  {
    src: "images/saso-tusar-yP19KADwhEI-unsplash.jpg",
    photographer: "Sašo Tušar",
    profileUrl: "https://unsplash.com/@sasotusar?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    imageUrl: "https://unsplash.com/photos/silhouette-photo-of-a-cat-yP19KADwhEI?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    description: "A cat's silhouette against a glowing sunset."
  },
  {
    src: "images/maicol-santos-JI7aL1aMLHc-unsplash.jpg",
    photographer: "Maicol Santos",
    profileUrl: "https://unsplash.com/@maicol_santos?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    imageUrl: "https://unsplash.com/photos/white-and-black-cat-JI7aL1aMLHc?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    description: "A black and white cat on a stoney path near seaside"
  },
  {
    src: "images/julia-kadel-T0YlQSzr7lE-unsplash.jpg",
    photographer: "Julia Kadel",
    profileUrl: "https://unsplash.com/@juliakadel?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    imageUrl: "https://unsplash.com/photos/black-cat-looking-at-the-camera-T0YlQSzr7lE?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    description: "A black cat with bright green eyes and sleek shiny fur"
  },
  {
    src: "images/haci-elmas-e5vXIrkYv58-unsplash.jpg",
    photographer: "Hacı Elmas",
    profileUrl: "https://unsplash.com/@hcelmas?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    imageUrl: "https://unsplash.com/photos/a-tabby-cat-with-a-split-face-color-sticking-out-its-tongue-e5vXIrkYv58?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash",
    description: "A tabby cat with a split face color sticking out its tongue"
  }
];

/*This line generates a random integer index between 0 (inclusive) and 
one less than the length of the images array by multiplying 
a random decimal (from 0 up to but not including 1) by the array length, 
then rounding down. This guarantees the index is always valid and never 
equals the array length
 */
const randomIndex = Math.floor(Math.random() * images.length);
//Get image from the array
const image = images[randomIndex];
//Get img tag from html
const randomImage = document.getElementById('randomImage');
//Get p tag from html
const imageCredit = document.getElementById('credit');
// Update the <img> element's source and alt text using the selected image object
randomImage.src = image.src;          // Sets the image file path for display
randomImage.alt = image.description;  // Sets the alt text
//Generate photo credits
imageCredit.innerHTML = `Photo by <a href="${image.profileUrl}">${image.photographer}</a> on <a href="${image.imageUrl}">Unsplash</a>`;
