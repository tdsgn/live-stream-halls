# Forum Live Rooms

Задача — переделать две странички для нового форума. Я тебе сейчас скину странички старого онлайн-форума, где была трансляция, а ты переделай под новый. Не используй вообще никакие там spa реакты и прочее, хочу чтобы это был чистых html+css+js. Странички супер простые.

Вот старые:
1. https://forumtishina.online/live/ — общая страничка с залами. Их тут два
2. https://forumtishina.online/live/hall-1/ — вот зал № 1
3. https://forumtishina.online/live/hall-2/ — вот зал №2

Вот новый форум, вторая версия — https://forumtishina.online/

Соответственно, что мне нужно
1. Общая страничка как в примере, но не 2, а 3 зала
2. Странички залов

Пожелания:
1. Забери фирстиль, название, цвета со второго форума и интегрируй в первый.
2. Блок «при проддержке» полностью забери с сайта https://forumtishina.online/
3. Блок инфопартнеров полностью забери с сайта https://forumtishina.online/
4. Генеральный спонсор зала №2 — Т-студия. Лого забери с https://forumtishina.online/, сделай переходом в новом окне на https://tdsgn.ru
5. Зал №1 и Зал №2 модераторы те же, 3 зал пока не знаем, вставь там рыбу какую-то, заглушку
6. Сделай вверху в залах, вместо навигации "← Все залы← Зал 1" прям на всю ширину блока 3 переключателя, 3 ссылки — Зал 1, Зал 2, Зал 3. Активный не кликабельный и подсвечиваем, остальные кликабельные. Ссылки сделай заметные, синие наверное, как кнопки на основном сайте
7. В каждом зале крупно сделай счетчик "ХХХ" и ниже подпись более мелкую "Сейчас онлайн на форуме". Сделай, чтобы счетчик всё время менялся. Сделай мне отдельную страницу где я буду модерировать цифру, откуда она будет браться. Мне надо чтобы на этой странице было "Зал 1 — число — кнопки" Зал 2 — число — кнопки" "Зал 3 — число — кнопки". Число — это сколько сейчас, от которого показываем. Число я могу вводить руками. Кнопки должны быть 300, 500, 800, 1000, 1200, 1500, 2000, 3000, 3300, 3500, 4000. При нажатии на кнопку количество онлайна начинает увеличиваться или уменьшаться до этого числа за примерно 15 секунд. Число в залах постоянно каждые 30 секунд должно меняться, подтягиваться с этой страницы. И должно быть всегда в диапазоне на +100. Т.е. если я нажал на кнопку 500, то число постоянно меняется от 500 до 600. Рандомно. Если нажал 1500, то от 1500 до 1600 и т.д. Если я руками ввожу, то тоже самое. Например я ввёл 10, то тогда число меняется каждые 30 секунд рандомно от 10 до 110.

Надо также как в примере в залы вставить код плеера и код чата, кидаю тебе сюда коды. Вставь тоже как в примере 1 в 1, чтобы там адаптивность была, все дела.

ВОт коды плееров и чатов:
Зал 1
Трансляция 
<div style="position: relative; padding-top: 56.25%; width: 100%"><iframe src="https://kinescope.io/embed/0cE4ZbDGWkY7JLazk6eUoy" allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write; screen-wake-lock;" frameborder="0" allowfullscreen style="position: absolute; width: 100%; height: 100%; top: 0; left: 0;"></iframe></div>

Чат
<iframe src="https://kinescope.io/chat/0cE4ZbDGWkY7JLazk6eUoy" allow="fullscreen" frameborder="0" allowfullscreen width="100%" height="100%"></iframe>

Зал 2
Трансляция 
<div style="position: relative; padding-top: 56.25%; width: 100%"><iframe src="https://kinescope.io/embed/0cE4ZcyL4THyBjhf1UZh7y" allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write; screen-wake-lock;" frameborder="0" allowfullscreen style="position: absolute; width: 100%; height: 100%; top: 0; left: 0;"></iframe></div>

Чат
<iframe src="https://kinescope.io/chat/0cE4ZcyL4THyBjhf1UZh7y" allow="fullscreen" frameborder="0" allowfullscreen width="100%" height="100%"></iframe>

Зал 3
Трансляция 
<div style="position: relative; padding-top: 56.25%; width: 100%"><iframe src="https://kinescope.io/embed/0cE4ZdnvF7Qs35o3Z49RnN" allow="autoplay; fullscreen; picture-in-picture; encrypted-media; gyroscope; accelerometer; clipboard-write; screen-wake-lock;" frameborder="0" allowfullscreen style="position: absolute; width: 100%; height: 100%; top: 0; left: 0;"></iframe></div>

Чат
<iframe src="https://kinescope.io/chat/0cE4ZdnvF7Qs35o3Z49RnN" allow="fullscreen" frameborder="0" allowfullscreen width="100%" height="100%"></iframe>

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://live-stream-halls.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/03a06be1-212f-41d2-8ca1-0411beb177ba).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
