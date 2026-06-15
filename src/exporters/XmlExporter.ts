import { DataExporter } from "./DataExporter";

export class XmlExporter extends DataExporter {
  protected render(): string {
    const users = this.data
      .map((user) =>
        [
          "  <user>",
          `    <id>${user.id}</id>`,
          `    <name>${this.escapeXml(user.name)}</name>`,
          `    <email>${this.escapeXml(user.email)}</email>`,
          `    <phone>${this.escapeXml(user.phone)}</phone>`,
          "  </user>",
        ].join("\n")
      )
      .join("\n");

    return ['<?xml version="1.0" encoding="UTF-8"?>', "<users>", users, "</users>"].join(
      "\n"
    );
  }

  protected afterRender(): void {
    this.result += `\n<!-- Експорт згенеровано: ${new Date().toISOString()} -->`;
  }

  protected save(): void {
    this.writeResult("./dist/users.xml");
  }

  private escapeXml(value: string): string {
    return value
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
}
