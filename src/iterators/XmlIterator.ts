import { readFileSync } from "fs";
import { XMLParser } from "fast-xml-parser";
import { UserData } from "../data/UserData";

type ParsedUsersXml = {
  users: {
    user: UserData | UserData[];
  };
};

export class XmlIterator implements Iterable<UserData> {
  private users: UserData[];

  constructor(filePath: string) {
    const parser = new XMLParser({
      ignoreAttributes: false,
      parseTagValue: true,
    });
    const parsed = parser.parse(readFileSync(filePath, "utf-8")) as ParsedUsersXml;
    const users = parsed.users.user;

    this.users = Array.isArray(users) ? users : [users];
  }

  *[Symbol.iterator](): Iterator<UserData> {
    for (const user of this.users) {
      yield user;
    }
  }
}
