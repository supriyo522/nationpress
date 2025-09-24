import { faker } from "@faker-js/faker";
import { GENRES } from "./constants";

export default function generateBooks(count = 10000) {
  const rows = [];
  for (let i = 0; i < count; i++) {
    rows.push({
      Title: faker.lorem.words({ min: 2, max: 6 }),
      Author: faker.person.fullName(),
      Genre: faker.helpers.arrayElement(GENRES),
      PublishedYear: String(faker.number.int({ min: 1900, max: 2025 })),
      ISBN: faker.string.numeric(13),
    });
  }
  return rows;
}
