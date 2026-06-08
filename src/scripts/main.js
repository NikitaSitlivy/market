const courses = [
  {
    title: 'The Ultimate Google Ads Training Course',
    author: 'Jerome Bell',
    price: 100,
    category: 'Marketing',
    image: 'src/images/image-1.png',
  },
  {
    title: 'Product Management Fundamentals',
    author: 'Marvin McKinney',
    price: 480,
    category: 'Management',
    image: 'src/images/image-2.png',
  },
  {
    title: 'HR Management and Analytics',
    author: 'Leslie Alexander Li',
    price: 200,
    category: 'HR & Recruiting',
    image: 'src/images/image-3.png',
  },
  {
    title: 'Brand Management & PR Communications',
    author: 'Kristin Watson',
    price: 530,
    category: 'Marketing',
    image: 'src/images/image-4.png',
  },
  {
    title: 'Graphic Design Basic',
    author: 'Guy Hawkins',
    price: 500,
    category: 'Design',
    image: 'src/images/image-5.png',
  },
  {
    title: 'Business Development Management',
    author: 'Dianne Russell',
    price: 400,
    category: 'Management',
    image: 'src/images/image-6.png',
  },
  {
    title: 'Highload Software Architecture',
    author: 'Brooklyn Simmons',
    price: 600,
    category: 'Development',
    image: 'src/images/image-7.png',
  },
  {
    title: 'Human Resources - Selection and Recruitment',
    author: 'Kathryn Murphy',
    price: 150,
    category: 'HR & Recruiting',
    image: 'src/images/image-8.png',
  },
  {
    title: 'User Experience. Human-centered Design',
    author: 'Cody Fisher',
    price: 240,
    category: 'Design',
    image: 'src/images/image-9.png',
  },
  {
    title: 'Social Media Marketing Strategy',
    author: 'Annette Black',
    price: 320,
    category: 'Marketing',
    image: 'src/images/image-1.png',
  },
  {
    title: 'Frontend Developer Career Track',
    author: 'Albert Flores',
    price: 450,
    category: 'Development',
    image: 'src/images/image-7.png',
  },
  {
    title: 'Agile Management Essentials',
    author: 'Floyd Miles',
    price: 280,
    category: 'Management',
    image: 'src/images/image-2.png',
  },
  {
    title: 'Recruitment Marketing Basics',
    author: 'Jenny Wilson',
    price: 210,
    category: 'HR & Recruiting',
    image: 'src/images/image-8.png',
  },
  {
    title: 'Interface Animation Principles',
    author: 'Wade Warren',
    price: 360,
    category: 'HR & Recruiting',
    image: 'src/images/image-8.png',
  },
  {
    title: 'Node.js API Development',
    author: 'Robert Fox',
    price: 620,
    category: 'Development',
    image: 'src/images/image-7.png',
  },
  {
    title: 'Performance Marketing Analytics',
    author: 'Courtney Henry',
    price: 390,
    category: 'Marketing',
    image: 'src/images/image-4.png',
  },
  {
    title: 'Team Leadership for Product Managers',
    author: 'Cameron Williamson',
    price: 510,
    category: 'HR & Recruiting',
    image: 'src/images/image-8.png',
  },
];

const state = {
  category: 'All',
  search: '',
  visibleCount: 9,
};

const categoryOrder = ['All', 'Marketing', 'Management', 'HR & Recruiting', 'Design', 'Development'];
const categoryMods = {
  Marketing: 'marketing',
  Management: 'management',
  'HR & Recruiting': 'hr',
  Design: 'design',
  Development: 'development',
};

const grid = document.querySelector('[data-grid]');
const filters = document.querySelector('[data-filters]');
const search = document.querySelector('[data-search]');
const loadMore = document.querySelector('[data-load-more]');
const loadMoreText = document.querySelector('[data-load-more-text]');
const empty = document.querySelector('[data-empty]');

let loadTimerId = null;
let renderTimerId = null;

const getCount = (category) =>
  category === 'All' ? courses.length : courses.filter((course) => course.category === category).length;

const createFilter = (category) => {
  const button = document.createElement('button');
  button.className = 'courses__filter';
  button.type = 'button';
  button.dataset.category = category;
  button.setAttribute('aria-pressed', String(category === state.category));
  button.innerHTML = `${category} <sup class="courses__filter-count">${getCount(category)}</sup>`;
  return button;
};

const createCard = (course, index) => {
  const card = document.createElement('article');
  const categoryMod = categoryMods[course.category];
  card.className = 'course-card';
  card.style.setProperty('--card-index', index);
  card.innerHTML = `
    <div class="course-card__media">
      <img class="course-card__image" src="${course.image}" alt="${course.author}" loading="lazy">
    </div>
    <div class="course-card__body">
      <span class="course-card__category course-card__category--${categoryMod}">${course.category}</span>
      <h2 class="course-card__title">${course.title}</h2>
      <p class="course-card__meta"><span class="course-card__price">$${course.price}</span> | by ${course.author}</p>
    </div>
  `;
  return card;
};

const getFilteredCourses = () => {
  const normalizedSearch = state.search.trim().toLowerCase();

  return courses.filter((course) => {
    const matchesCategory = state.category === 'All' || course.category === state.category;
    const matchesSearch = course.title.toLowerCase().includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });
};

const renderFilters = () => {
  filters.replaceChildren(...categoryOrder.map(createFilter));
};

const updateCoursesState = (filteredCourses, visibleCourses) => {
  empty.hidden = filteredCourses.length !== 0;
  loadMore.hidden = visibleCourses.length >= filteredCourses.length;
};

const renderCourses = () => {
  const filteredCourses = getFilteredCourses();
  const visibleCourses = filteredCourses.slice(0, state.visibleCount);

  grid.replaceChildren(...visibleCourses.map(createCard));
  updateCoursesState(filteredCourses, visibleCourses);
};

const appendCourses = (previousVisibleCount) => {
  const filteredCourses = getFilteredCourses();
  const visibleCourses = filteredCourses.slice(0, state.visibleCount);
  const nextCourses = filteredCourses.slice(previousVisibleCount, state.visibleCount);
  const nextCards = nextCourses.map((course, index) => createCard(course, index));

  grid.append(...nextCards);
  updateCoursesState(filteredCourses, visibleCourses);
};

const renderCoursesAnimated = () => {
  grid.classList.add('courses__grid--changing');
  window.clearTimeout(renderTimerId);

  renderTimerId = window.setTimeout(() => {
    renderCourses();
    grid.classList.remove('courses__grid--changing');
  }, 140);
};

const stopLoading = () => {
  window.clearTimeout(loadTimerId);
  loadMore.classList.remove('courses__load--loading');
  loadMore.disabled = false;
  loadMore.removeAttribute('aria-busy');
  loadMoreText.textContent = 'Load more';
};

filters.addEventListener('click', (event) => {
  const button = event.target.closest('.courses__filter');

  if (!button) {
    return;
  }

  state.category = button.dataset.category;
  state.visibleCount = 9;
  stopLoading();

  [...filters.children].forEach((filter) => {
    filter.setAttribute('aria-pressed', String(filter === button));
  });

  renderCoursesAnimated();
});

search.addEventListener('input', (event) => {
  state.search = event.target.value;
  state.visibleCount = 9;
  stopLoading();
  renderCoursesAnimated();
});

loadMore.addEventListener('click', () => {
  if (loadMore.classList.contains('courses__load--loading')) {
    return;
  }

  loadMore.classList.add('courses__load--loading');
  loadMore.disabled = true;
  loadMore.setAttribute('aria-busy', 'true');
  loadMoreText.textContent = 'Loading...';

  window.clearTimeout(loadTimerId);
  const previousVisibleCount = state.visibleCount;

  loadTimerId = window.setTimeout(() => {
    state.visibleCount += 3;
    appendCourses(previousVisibleCount);
    stopLoading();
  }, 420);
});

renderFilters();
renderCourses();
