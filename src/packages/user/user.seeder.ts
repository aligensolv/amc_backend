import { UserFactory } from "./user.factory";
import { prisma } from "../../core/prisma/client";

export class UserSeeder {
  /**
   * Run the database seeds.
   */
  static async run(): Promise<void> {
    // Default seeding logic - customize as needed
    await this.seed();
  }

  /**
   * Seed Users table.
   */
  private static async seed(): Promise<void> {
    console.log(`🌱 Seeding Users...`);

    // Create your seeding logic here
    const usersData = UserFactory.count(10).make();

    const result = await prisma.user.createMany({
      data: usersData,
      skipDuplicates: true,
    });

    console.log(`✅ Seeded ${result.count} Users`);
  }

  /**
   * Truncate the Users table.
   */
  static async truncate(): Promise<void> {
    console.log(`🧹 Truncating Users table...`);
    
    const result = await prisma.user.deleteMany({});
    
    console.log(`✅ Truncated ${result.count} Users`);
  }

  /**
   * Fresh seed - truncate then seed.
   */
  static async fresh(): Promise<void> {
    await this.truncate();
    await this.run();
  }
}
