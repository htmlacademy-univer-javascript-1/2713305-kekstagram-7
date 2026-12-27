const PHOTO_COUNT = 25;
const MAX_COMMENTS = 30;

const names = ['Артём', 'Анна', 'Максим', 'Мария', 'Иван', 'Дарья'];

const messages = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра.',
  'В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают.',
  'Как можно было поймать такой неудачный момент?!'
];

const descriptions = [
  'Красивый момент из жизни.',
  'Фотография на память.',
  'Отличный день на прогулке.',
  'Интересный кадр.',
  'Новая фотография из путешествия.'
];

const getRandomInteger = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const getRandomElement = (array) =>
  array[getRandomInteger(0, array.length - 1)];

let commentId = 0;

const createComment = () => {
  const firstMessage = getRandomElement(messages);
  const secondMessage = getRandomElement(messages);

  return {
    id: ++commentId,
    avatar: `img/avatar-${getRandomInteger(1, 6)}.svg`,
    message: Math.random() < 0.5
      ? firstMessage
      : `${firstMessage} ${secondMessage}`,
    name: getRandomElement(names)
  };
};

const createPhoto = (id) => ({
  id,
  url: `photos/${id}.jpg`,
  description: getRandomElement(descriptions),
  likes: getRandomInteger(15, 200),
  comments: Array.from(
    { length: getRandomInteger(0, MAX_COMMENTS) },
    createComment
  )
});

export const photos = Array.from(
  { length: PHOTO_COUNT },
  (_, index) => createPhoto(index + 1)
);

