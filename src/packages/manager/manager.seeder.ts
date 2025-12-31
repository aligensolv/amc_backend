import { ManagerFactory } from "./manager.factory";
import { prisma } from "../../core/prisma/client";

export class ManagerSeeder {
  /**
   * Run the database seeds.
   */
  static async run(): Promise<void> {
    // Default seeding logic - customize as needed
    await this.seed();
  }

  /**
   * Seed Managers table.
   */
  private static async seed(): Promise<void> {
    console.log(`🌱 Seeding Managers...`);

    // Create your seeding logic here
    const managersData = ManagerFactory.count(10).make();

    const result = await prisma.manager.createMany({
      data: managersData,
      skipDuplicates: true,
    });

    console.log(`✅ Seeded ${result.count} Managers`);
  }

  /**
   * Truncate the Managers table.
   */
  static async truncate(): Promise<void> {
    console.log(`🧹 Truncating Managers table...`);
    
    const result = await prisma.manager.deleteMany({});
    
    console.log(`✅ Truncated ${result.count} Managers`);
  }

  /**
   * Fresh seed - truncate then seed.
   */
  static async fresh(): Promise<void> {
    await this.truncate();
    await this.run();
  }
}
