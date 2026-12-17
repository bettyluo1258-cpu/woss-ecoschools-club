const menuButton = document.querySelector('#menu-toggle');
const navigation = document.querySelector('#nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation.classList.toggle('is-open', !isOpen);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  });
});

const filterButtons = document.querySelectorAll('[data-filter]');
const topicCards = document.querySelectorAll('[data-topic]');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle('is-active', item === button));
    topicCards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.topic !== filter;
    });
  });
});

const stories = {
  quiet: {
    title: 'Right Next to You',
    format: 'Illustrated mini-poster / All ages',
    text: 'On a quiet city street, a young girl notices an older person and offers a helping hand beneath the soft rain. The scene celebrates everyday kindness, companionship, and the ways care can appear without words.',
    image: './Untitled Design (2).png',
  },
  words: {
    title: 'The Words We Carry',
    format: 'Short visual story / All ages',
    text: 'Sami starts at a new school. A drawing and a few words in two languages help him make a friend.',
  },
  welcome: {
    title: 'The Stories We Keep',
    format: 'Illustrated short story / All ages',
    author: 'BY BETWEEN MARGINS',
    book: [
      'I used to think the old recipe book in Grandma’s kitchen was nothing more than a collection of faded pages and handwritten instructions. I never understood why she kept it so carefully, or why it always sat in the same place beside the kitchen cabinet.',
      'That afternoon, I finally asked her.',
      '“What makes this book so special?”',
      'Grandma looked up from the counter, where she was arranging ingredients into small bowls. She followed my gaze to the wooden cupboard and smiled.',
      '“Come here and grab the book, Esme,” she said. “There’s something I want to show you.”',
      'I pulled the book from its place. Its cover was worn, the edges of its pages slightly yellow, and its spine had begun to loosen up with age. When I opened it, I found pages and pages of recipes written in different handwriting, some neat and careful, while others were slanted and hurried. There were little notes in the margins too, and a few faded photographs tucked between the pages.',
      '“These belonged to your great-grandmother,” Grandma explained, pointing to the recipes. “She taught me how to make it when I was about your age.”',
      'I looked up at her in surprise. It was strange to imagine Grandma as a little girl, standing in a kitchen much like this one.',
      '“What was she like?”',
      'Grandma paused for a moment, as if searching through a memory.',
      '“She was always humming,” she said. “And she never measured anything properly. I’d stand on a little wooden stool beside her, trying to follow every instruction, but she’d always tell me that some things couldn’t be learned from a recipe.”',
      '“What do you mean?”',
      '“Well,” she replied, laughing softly, “you can write down how much flour to use, but you can’t write down the feeling of making something with someone you love.”',
      'I thought about this as we began preparing the recipe together.',
      'Grandma showed me how to measure the ingredients, and mix everything in a large ceramic bowl. Every so often, she’d stop to correct something I was doing, or add a little extra of an ingredient that the recipe didn’t even mention.',
      '“How am I supposed to know how much to put in if it’s not even written down?” I asked.',
      '“You learn by trying,” she said. “And sometimes, by making mistakes.”',
      'I learned that lesson rather quickly when I accidentally added too much of one ingredient. Grandma examined the mixture, then looked at me with an amused expression.',
      '“Well,” she said, “I suppose this will be our own version.”',
      'I laughed.',
      'While we waited for our creation to finish, Grandma told me more stories about her childhood. I listened to her describe the kitchen she grew up in, the voices around the table, and the afternoons she spent learning to bake from her own grandmother. I began to realize that the recipe was only a small part of what was passed down through our family.',
      'The food was finally ready. We sat together at the kitchen table, sharing what we had made. Outside, the afternoon light was beginning to fade, leaving soft golden shadows across the counter tops.',
      'After a while, Grandma stood up and returned with the old recipe book.',
      '“Esme, I think it’s time this belonged to you,” she said, placing it in front of me.',
      '“But Grandma, it’s yours!”',
      '“It was my grandmother’s before it was mine. Now, I’d like you to keep it.”',
      'I ran my fingers along the worn-out cover. It suddenly felt much heavier than just a simple book of recipes.',
      'That evening, before leaving, I opened it once more. Near the back, I found an empty page. I picked up a pencil and carefully wrote the name of the recipe we had made. Beneath it, I added one small note:',
      'Made with Grandma one sunny afternoon. A little too much of one ingredient was added, but just enough laughter and joy.',
      'I closed the book and tucked it safely in my bag.',
      'For the first time, I understood why Grandma had kept those pages for so many years. They weren’t simply instructions for making food. They were pieces of people’s lives, preserved in handwriting, memories, ingredients, and notes in the margins.',
      'And now, one of those pages tells a story of my own.',
      'I used to think the old recipe book was full of random recipes of foods.',
      'Now, I know it is full of us.'
    ],
  },
};

const storyDialog = document.querySelector('#story-dialog');
const dialogFormat = document.querySelector('#dialog-format');
const dialogTitle = document.querySelector('#dialog-title');
const dialogStory = document.querySelector('#dialog-story');
const dialogArt = document.querySelector('#dialog-art');

document.querySelectorAll('[data-story]').forEach((button) => {
  button.addEventListener('click', () => {
    const story = stories[button.dataset.story];
    dialogFormat.textContent = story.format;
    dialogTitle.textContent = story.title;
    dialogStory.replaceChildren();
    storyDialog.classList.toggle('is-book', Boolean(story.book));
    dialogArt.replaceChildren();

    if (story.book) {
      const author = document.createElement('p');
      author.className = 'book-author';
      author.textContent = story.author;
      dialogStory.append(author);

      const pages = document.createElement('div');
      pages.className = 'book-pages';
      story.book.forEach((paragraph) => {
        const text = document.createElement('p');
        text.textContent = paragraph;
        pages.append(text);
      });
      dialogStory.append(pages);
    } else {
      const text = document.createElement('p');
      text.textContent = story.text;
      dialogStory.append(text);
    }

    if (story.image) {
      const image = document.createElement('img');
      image.src = story.image;
      image.alt = 'Artwork for Right Next to You';
      dialogArt.append(image);
    }
    storyDialog.showModal();
  });
});

document.querySelector('#dialog-close').addEventListener('click', () => storyDialog.close());
storyDialog.addEventListener('click', (event) => {
  if (event.target === storyDialog) storyDialog.close();
});

const contactForm = document.querySelector('#contact-form');
const formMessage = document.querySelector('#form-message');
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.textContent = 'Preview received. Connect an inbox before launch to deliver messages.';
  formMessage.hidden = false;
  contactForm.reset();
});
