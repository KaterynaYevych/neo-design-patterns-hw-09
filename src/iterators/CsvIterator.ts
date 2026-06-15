import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class CsvIterator implements Iterable<UserData> {
  private users: UserData[];

  constructor(filePath: string) {
    const content = readFileSync(filePath, "utf-8");
    const rows = content.trim().split("\n").slice(1);

    this.users = rows.map((row) => {
      const [id, name, email, phone] = this.parseRow(row);

      return {
        id: Number(id),
        name,
        email,
        phone,
      };
    });
  }

  *[Symbol.iterator](): Iterator<UserData> {
    for (const user of this.users) {
      yield user;
    }
  }

  private parseRow(row: string): string[] {
    const result: string[] = [];
    let current = "";
    let insideQuotes = false;

    for (let index = 0; index < row.length; index += 1) {
      const char = row[index];
      const nextChar = row[index + 1];

      if (char === '"' && nextChar === '"') {
        current += '"';
        index += 1;
        continue;
      }

      if (char === '"') {
        insideQuotes = !insideQuotes;
        continue;
      }

      if (char === "," && !insideQuotes) {
        result.push(current);
        current = "";
        continue;
      }

      current += char;
    }

    result.push(current);
    return result;
  }
}
