import { DataExporter } from "./DataExporter";

export class CsvExporter extends DataExporter {
  protected render(): string {
    const rows = this.data.map((user) =>
      [user.id, user.name, user.email, user.phone]
        .map((value) => this.escapeCsv(String(value)))
        .join(",")
    );

    return ["id,name,email,phone", ...rows].join("\n");
  }

  protected save(): void {
    this.writeResult("./dist/users.csv");
  }

  private escapeCsv(value: string): string {
    if (!/[",\n]/.test(value)) {
      return value;
    }

    return `"${value.replace(/"/g, '""')}"`;
  }
}
