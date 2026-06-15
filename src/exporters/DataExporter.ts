import { existsSync, mkdirSync, writeFileSync } from "fs";
import { dirname } from "path";
import fetch from "node-fetch";
import { UserData } from "../data/UserData";

type ApiUser = {
  id: number;
  name: string;
  email: string;
  phone: string;
};

export abstract class DataExporter {
  protected data: UserData[] = [];
  protected result = "";
  private rawData: ApiUser[] = [];

  public async export(): Promise<void> {
    await this.load();
    this.transform();
    this.beforeRender();
    this.result = this.render();
    this.afterRender();
    this.save();
  }

  protected async load(): Promise<void> {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error(`Failed to load users: ${response.statusText}`);
    }

    this.rawData = (await response.json()) as ApiUser[];
  }

  protected transform(): void {
    this.data = this.rawData
      .map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      }))
      .sort((first, second) => first.name.localeCompare(second.name));
  }

  protected beforeRender(): void {}

  protected afterRender(): void {}

  protected writeResult(filePath: string): void {
    const dirPath = dirname(filePath);

    if (!existsSync(dirPath)) {
      mkdirSync(dirPath, { recursive: true });
    }

    writeFileSync(filePath, this.result, "utf-8");
  }

  protected abstract render(): string;
  protected abstract save(): void;
}
