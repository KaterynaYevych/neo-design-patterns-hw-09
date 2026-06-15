import { readFileSync } from "fs";
import { UserData } from "../data/UserData";

export class JsonIterator implements Iterable<UserData> {
  private users: UserData[];

  constructor(filePath: string) {
    this.users = JSON.parse(readFileSync(filePath, "utf-8")) as UserData[];
  }

  *[Symbol.iterator](): Iterator<UserData> {
    for (const user of this.users) {
      yield user;
    }
  }
}
