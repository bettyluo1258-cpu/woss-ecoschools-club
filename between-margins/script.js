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
    text: 'A young reader and their grandparent trade stories and recipes, sharing memories across generations.',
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
    dialogStory.textContent = story.text;
    dialogArt.replaceChildren();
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
