# Орша, 1770-е: 3D-модель города

**Открыть: https://alehnat.github.io/orsha-1778/**

![Вид на город](preview.jpg)

Любительская реконструкция Орши 1770-х годов по плану 1778 года. Это не научная работа: реки, кварталы и места многих зданий взяты с плана, но облик большинства построек, деревья и часть слоёв предположительны. Что откуда взято, описано на самой странице в разделе «Что достоверно».

Нашли ошибку или знаете документ об Орше того времени? Напишите в Issues.

## Источники

- План 1778 г. (Архив военно-морского флота, ф. 3/л, оп. 25, д. 1747): [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vor%C5%A1a._%D0%92%D0%BE%D1%80%D1%88%D0%B0_%281778%29.jpg), общественное достояние.
- План 1783 г. (РГАДА, ф. 1356, оп. 1, д. 2175): [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vor%C5%A1a._%D0%92%D0%BE%D1%80%D1%88%D0%B0_%281783%29.jpg).
- План 1798 г. (РГВИА, ф. 846, оп. 16, д. 21528): [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Vor%C5%A1a._%D0%92%D0%BE%D1%80%D1%88%D0%B0_%281798%29.jpg).
- Синагога: фотографии начала XX в. на Wikimedia Commons ([1](https://commons.wikimedia.org/wiki/File:Ar%C5%A1anskaja_synagoga._%D0%90%D1%80%D1%88%D0%B0%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D1%81%D1%8B%D0%BD%D0%B0%D0%B3%D0%BE%D0%B3%D0%B0_%28M._Astankovi%C4%8D,_1905%29.jpg), [2](https://commons.wikimedia.org/wiki/File:Ar%C5%A1anskaja_synagoga._%D0%90%D1%80%D1%88%D0%B0%D0%BD%D1%81%D0%BA%D0%B0%D1%8F_%D1%81%D1%8B%D0%BD%D0%B0%D0%B3%D0%BE%D0%B3%D0%B0_%281901-18%29.jpg)), общественное достояние.
- Замок 1560 г.: опись 12 июля 1560 г. («Документы Московского архива министерства юстиции», т. 1, 1897, с. 123–129); реконструкция О. Н. Левко («Средневековые территориально-административные центры северо-восточной Беларуси», Минск, 2004, с. 104–106, рис. 34); церковь по рисунку Д. Струкова ([Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%D0%A6%D0%B5%D1%80%D0%BA%D0%BE%D0%B2%D1%8C_%D0%BE%D1%80%D1%88%D0%B0%D0%BD%D1%81%D0%BA%D0%BE%D0%B3%D0%BE_%D0%B7%D0%B0%D0%BC%D0%BA%D0%B0.jpg)).
- Церковь Рождества Богородицы: фундаменты по раскопкам 1995–1996 гг., там же, с. 161–163, рис. 72.
- Двор иезуитов (ограда, трапезная, крытый переход): там же, с. 163–164, рис. 48.
- Высоты: Copernicus DEM, © DLR e.V. 2010–2014 и © Airbus Defence and Space GmbH 2014–2018, предоставлены в рамках COPERNICUS Европейским союзом и ESA.
- Привязка к современной карте: © участники [OpenStreetMap](https://www.openstreetmap.org/copyright), ODbL.
- 3D-графика: [three.js](https://threejs.org/), MIT.

## Лицензии

- **Код** (программы в `src/` и код страницы): [MIT](LICENSE).
- **Модель** (3D-модель города, в том числе GLB со страницы, `src/data.json`, текстуры земли, тексты и картинка): [CC BY 4.0](LICENSE-CC-BY-4.0.txt). Можно использовать и менять, в том числе в коммерческих целях, с указанием автора. Например: «Орша, 1770-е: 3D-модель города, AlehNat, https://alehnat.github.io/orsha-1778/, CC BY 4.0».
- **Чужие материалы** остаются на своих условиях: фотографии `img/jesuits-today.jpg` — Denis Blisch, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.ru), и `img/bernardines-today.jpg` и `img/trinitarians-today.jpg` — Gandvik, `img/castle-trakai.jpg` — Wojsyl, `img/castle-today.jpg` — Futureal, все четыре [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/deed.ru), `img/franciscans-today.jpg` и `img/dominicans-today.jpg` — Mikra72, CC0, остальные картинки в `img/` — старые снимки, чертежи и планы в общественном достоянии; план 1778 г. (`src/plan.jpg`) — общественное достояние; высоты Copernicus, данные OpenStreetMap и three.js — по лицензиям, указанным в «Источниках». При использовании модели сохраняйте и эти указания.

## Сборка

Страница статическая, сервер не нужен: `index.html` содержит всё внутри.

```sh
npm ci
bash src/bundle.sh
```

`src/trace.py` строит `src/data.json` и текстуры по плану. Для него нужны исходный скан плана, данные OpenStreetMap и высоты, которых в репозитории нет; для сборки страницы они не требуются.
